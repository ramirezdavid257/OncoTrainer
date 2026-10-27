import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { generateContent } from '../pipeline/src/generator/generator';
import { purgeJob } from '../pipeline/src/purger/purger';
import { LlmClient } from '../pipeline/src/llm/client';

// 1. Cargar variables de entorno
const appEnvPath = path.resolve('app/.env.local');
const pipelineEnvPath = path.resolve('pipeline/.env.local');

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

const appEnv = parseEnv(appEnvPath);
const pipeEnv = parseEnv(pipelineEnvPath);

const supabaseUrl = appEnv.VITE_SUPABASE_URL;
const serviceRoleKey = appEnv.E2E_SUPABASE_SERVICE_ROLE_KEY;
const apiKey = pipeEnv.LLM_API_KEY;
const baseUrl = pipeEnv.LLM_BASE_URL || 'https://generativelanguage.googleapis.com/v1beta/openai/';
const model = pipeEnv.LLM_MODEL || 'gemini-3.5-flash';

const maxTokens = Number(pipeEnv.LLM_MAX_TOKENS || 16384);

if (!supabaseUrl || !serviceRoleKey || !apiKey) {
  console.error('Error: Faltan credenciales en app/.env.local o pipeline/.env.local');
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

async function runIntegration(): Promise<void> {
  console.log('=== PRUEBA DE INTEGRACIÓN F3.2 (Pipeline Gen & Purge Remoto) ===');
  console.log(`Modelo: ${model}`);

  // 1. Insertar una fuente FIXTURE autorizada para la prueba
  console.log('1. Creando fuente FIXTURE autorizada en content_sources...');
  const { data: fixtureSource, error: srcErr } = await supabase
    .from('content_sources')
    .insert({
      kind: 'guideline',
      name: '[FIXTURE] Guía de Práctica Clínica HER2+ (Prueba F3.2)',
      version: 'v.2026.1',
      authorized: true,
      notes: 'Fuente temporal autorizada para prueba de integración F3.2'
    })
    .select('id, name')
    .single();

  if (srcErr) {
    throw new Error(`Error creando fuente fixture: ${srcErr.message}`);
  }
  console.log(`-> Fuente creada: ${fixtureSource.name} (${fixtureSource.id})`);

  let jobId: string | undefined;

  try {
    // 2. Ejecutar generación de 3 preguntas de control con Gemini 3.5 Flash
    console.log('\n2. Ejecutando pipeline gen pregunta_control --scenario her2-temprano --count 3 --tier 1 --fixture...');
    const report = await generateContent({
      type: 'pregunta_control',
      scenarioSlug: 'her2-temprano',
      count: 3,
      tier: 1,
      isFixture: true,
      client: supabase,
      llmClient
    });

    jobId = report.jobId;
    console.log(`-> Generación finalizada. Job ID: ${jobId}`);
    console.log(`-> Elementos creados: ${report.createdCount} / 3`);
    console.log(`-> Elementos rechazados: ${report.rejectedCount}`);
    console.log(`-> Modelo reportado: ${report.model}`);
    console.log(`-> Tokens consumidos: ${report.totalTokens}`);

    if (!jobId || report.createdCount !== 3) {
      throw new Error(`Se esperaban 3 elementos creados, se crearon: ${report.createdCount}`);
    }

    // 3. Verificar en la base de datos remota
    console.log('\n3. Verificando estado en Supabase remoto...');
    const { data: job, error: jobErr } = await supabase
      .from('generation_jobs')
      .select('id, status, items_created, model, scope')
      .eq('id', jobId)
      .single();

    if (jobErr) throw new Error(`Error consultando job: ${jobErr.message}`);
    console.log('-> Job en BD:', job);
    if (job.status !== 'done') throw new Error(`El job debió quedar en 'done', está en: ${job.status}`);
    if (job.items_created !== 3) throw new Error(`items_created debió ser 3, es: ${job.items_created}`);

    // Consultar las preguntas insertadas en draft_ai
    const { data: questions, error: qErr } = await supabase
      .from('questions')
      .select('id, kind, status, tier, stem, question_options(letter, is_correct)')
      .eq('generation_job_id', jobId);

    if (qErr) throw new Error(`Error consultando preguntas: ${qErr.message}`);
    console.log(`-> Preguntas encontradas en BD con generation_job_id: ${questions?.length}`);

    if (!questions || questions.length !== 3) {
      throw new Error(`Se esperaban 3 preguntas en draft_ai, se encontraron: ${questions?.length}`);
    }

    for (const q of questions) {
      if (q.status !== 'draft_ai') {
        throw new Error(`La pregunta ${q.id} debe estar en status 'draft_ai', está en: ${q.status}`);
      }
      const opts = (q.question_options as Array<{ letter: string; is_correct: boolean }>) || [];
      if (opts.length !== 5) {
        throw new Error(`La pregunta ${q.id} debe tener 5 opciones, tiene: ${opts.length}`);
      }
      const correctOpts = opts.filter((o) => o.is_correct);
      if (correctOpts.length !== 1) {
        throw new Error(`La pregunta ${q.id} debe tener exactamente 1 opción correcta, tiene: ${correctOpts.length}`);
      }
      console.log(`   * Pregunta: "${q.stem.slice(0, 70)}..." [Tier ${q.tier}] -> 5 opciones (1 correcta)`);
    }

    console.log('\n-> ¡Verificación de BD remota EXITOSA!');

    // 4. Ejecutar pipeline purge --job <jobId>
    console.log(`\n4. Ejecutando pipeline purge --job ${jobId}...`);
    const purgeResult = await purgeJob(jobId, supabase);
    console.log(`-> Preguntas eliminadas: ${purgeResult.purgedQuestions}`);
    console.log(`-> Capítulos eliminados: ${purgeResult.purgedChapters}`);
    console.log(`-> Job eliminado: ${purgeResult.purgedJob}`);

    // Confirmar que ya no existen registros de este job en BD
    const { data: remainingQ } = await supabase
      .from('questions')
      .select('id')
      .eq('generation_job_id', jobId);

    const { data: remainingJob } = await supabase
      .from('generation_jobs')
      .select('id')
      .eq('id', jobId)
      .maybeSingle();

    if ((remainingQ?.length ?? 0) > 0 || remainingJob) {
      throw new Error('FALLO: Quedaron registros residuales tras la purga');
    }
    console.log('-> ¡Base de datos limpia y verificada!');
  } finally {
    // 5. Eliminar la fuente FIXTURE
    console.log('\n5. Limpiando fuente FIXTURE...');
    await supabase.from('content_sources').delete().eq('id', fixtureSource.id);
    console.log('-> Fuente FIXTURE eliminada con éxito.');
  }

  console.log('\n=== ¡INTEGRACIÓN REMOTA F3.2 COMPLETADA CON ÉXITO! ===\n');
}

runIntegration().catch((err) => {
  console.error('\n*** ERROR EN PRUEBA DE INTEGRACIÓN ***\n', err);
  process.exit(1);
});
