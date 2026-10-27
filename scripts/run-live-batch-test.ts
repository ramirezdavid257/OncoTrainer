import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { generateContent } from '../pipeline/src/generator/generator';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';
import { purgeJob } from '../pipeline/src/purger/purger';
import { LlmClient } from '../pipeline/src/llm/client';
import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient';

function parseEnv(filePath: string): Record<string, string> {
  const vars: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return vars;
  for (const line of fs.readFileSync(filePath, 'utf8').split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const idx = t.indexOf('=');
    if (idx !== -1) {
      vars[t.slice(0, idx).trim()] = t.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return vars;
}

const appEnv = parseEnv(path.resolve('app/.env.local'));
const pipeEnv = parseEnv(path.resolve('pipeline/.env.local'));

const supabaseUrl = appEnv.VITE_SUPABASE_URL;
const serviceRoleKey = appEnv.E2E_SUPABASE_SERVICE_ROLE_KEY;
const apiKey = pipeEnv.LLM_API_KEY;
const baseUrl = pipeEnv.LLM_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai/';
const model = pipeEnv.LLM_MODEL_GEN || pipeEnv.LLM_MODEL || 'gemini-3.5-flash';
const maxTokens = Number(pipeEnv.LLM_MAX_TOKENS || 16384);
const contactEmail = pipeEnv.CONTACT_EMAIL || 'dev@oncotrainer.local';

if (!supabaseUrl || !serviceRoleKey || !apiKey) {
  console.error('Error: Faltan credenciales');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const llmClient = new LlmClient({
  config: {
    llmBaseUrl: baseUrl,
    llmApiKey: apiKey,
    llmModel: model,
    llmMaxTokens: maxTokens
  }
});

const crossrefClient = new CrossrefClient({ contactEmail });
const pubmedClient = new PubMedClient({ contactEmail });

async function runLiveBatchTest() {
  console.log('=== PRUEBA EN VIVO CON GEMINI REAL: LOTE DE 3 PREGUNTAS (her2-temprano, Tier 1) ===');
  console.log(`Modelo: ${model}`);

  // 1. Asegurar fuente autorizada
  let createdSourceId: string | null = null;
  const { data: existingSources } = await supabase
    .from('content_sources')
    .select('id')
    .eq('authorized', true)
    .limit(1);

  if (!existingSources || existingSources.length === 0) {
    const { data: newSrc } = await supabase
      .from('content_sources')
      .insert({
        kind: 'guideline',
        name: '[FIXTURE] Guía NCCN HER2+ Lote Test',
        version: 'v.2026',
        authorized: true,
        notes: 'Guía autorizada para prueba de lote real'
      })
      .select('id')
      .single();
    createdSourceId = newSrc?.id || null;
  }

  let jobId: string | null = null;
  const jobsToPurge: string[] = [];

  try {
    // 2. Generar lote de 3 preguntas con Gemini real
    console.log('\n1. Llamando a pipeline gen en modo batch (3 piezas)...');
    const genReport = await generateContent({
      type: 'pregunta_control',
      scenarioSlug: 'her2-temprano',
      batch: true,
      batchSize: 3,
      count: 3,
      tier: 1,
      isFixture: true,
      client: supabase,
      llmClient
    });

    jobId = genReport.jobId || null;
    if (jobId) jobsToPurge.push(jobId);

    console.log(`\nLote generado con éxito:`);
    console.log(`Job ID: ${jobId}`);
    console.log(`Modelo reportado: ${genReport.model}`);
    console.log(`Tokens consumidos: ${genReport.totalTokens}`);
    console.log(`Piezas creadas: ${genReport.createdCount}`);
    console.log(`Piezas rechazadas auto: ${genReport.rejectedCount}`);

    genReport.items.forEach((item) => {
      console.log(`- Elemento #${item.index}: ${item.valid ? 'VÁLIDO' : 'INVÁLIDO'} (intentos: ${item.attempts})`);
      if (!item.valid) {
        item.errors.forEach((e) => console.log(`    Error: ${e}`));
      }
    });

    if (!jobId || genReport.createdCount === 0) {
      throw new Error('No se generaron preguntas en el lote.');
    }

    // 3. Ejecutar pipeline verify sobre el job
    console.log('\n2. Verificando el lote con pipeline verify...');
    const verifyReport = await verifyDraftAi({
      jobId,
      client: supabase,
      crossrefClient,
      pubmedClient,
      llmClient,
      maxRegenAttempts: 2
    });

    console.log('\nResultado de la verificación:');
    console.log(`Total procesadas:    ${verifyReport.totalProcessed}`);
    console.log(`Pasan auto_verified: ${verifyReport.autoVerified}`);
    console.log(`Regeneradas:        ${verifyReport.regenerated}`);
    console.log(`Changes requested:  ${verifyReport.changesRequested}`);

    for (const r of verifyReport.results) {
      console.log(`\n* Pregunta ID: ${r.questionId} -> ${r.finalStatus.toUpperCase()}`);
      if (r.blockFailures.length > 0) {
        console.log('  Bloqueos detectados:');
        r.blockFailures.forEach((f) => console.log(`   [BLOCK] ${f}`));
      }
      if (r.warnings.length > 0) {
        console.log('  Advertencias:');
        r.warnings.forEach((w) => console.log(`   [WARN]  ${w}`));
      }
    }

    // Identificar posibles jobs de regeneración creados para purgarlos también
    const { data: regenJobs } = await supabase
      .from('generation_jobs')
      .select('id')
      .contains('scope', { regenerated_from: jobId });
    for (const rj of regenJobs || []) {
      jobsToPurge.push(rj.id);
    }
  } finally {
    // 4. Purgar todo
    console.log('\n3. Purgando datos del lote real (purgeJob)...');
    for (const j of jobsToPurge) {
      try {
        const pRes = await purgeJob(j, supabase);
        console.log(`Purgado job ${j}: ${pRes.purgedQuestions} preguntas eliminadas.`);
      } catch (err: unknown) {
        console.warn(`Aviso purgando job ${j}:`, (err as Error).message);
      }
    }
    if (createdSourceId) {
      await supabase.from('content_sources').delete().eq('id', createdSourceId);
    }
    console.log('Base de datos remota limpia.');
  }

  console.log('\n=== PRUEBA DE LOTE REAL CONCLUIDA ===\n');
}

runLiveBatchTest().catch((err) => {
  console.error('Error en prueba de lote real:', err);
  process.exit(1);
});
