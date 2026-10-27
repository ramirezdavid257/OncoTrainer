import { createClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';
import { generateContent } from '../pipeline/src/generator/generator';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';
import { purgeJob } from '../pipeline/src/purger/purger';
import { LlmClient } from '../pipeline/src/llm/client';
import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient';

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
const model = process.env.INTEGRATION_MODEL || 'gemini-3.5-flash';
const maxTokens = Number(pipeEnv.LLM_MAX_TOKENS || 16384);
const contactEmail = pipeEnv.CONTACT_EMAIL || 'dev@oncotrainer.local';

if (!supabaseUrl || !serviceRoleKey || !apiKey) {
  console.error('Error: Faltan credenciales en app/.env.local o pipeline/.env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const KATHERINE_DOI = '10.1056/NEJMoa1814017';

// Si MOCK_LLM=true, usa mock determinista para evitar agotar la cuota de 20 req/día de Gemini
const useMock = process.env.MOCK_LLM === 'true';

let llmClient: LlmClient;

if (useMock) {
  let callCount = 0;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  llmClient = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    completeJson: async () => {
      callCount++;
      if (callCount === 1) {
        return {
          data: {
            chapter_position: 1,
            tier: 1,
            competency: 'treatment_selection',
            difficulty: 2,
            stem: '¿Cuál es la conducta adyuvante estándar en una paciente con carcinoma de mama HER2+ y enfermedad residual invasiva tras terapia neoadyuvante en contexto de recursos óptimos [Tier 1]?',
            options: [
              { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', hint: 'Estándar KATHERINE', is_correct: true, explanation: 'Conducta estándar de acuerdo con el ensayo KATHERINE.' },
              { letter: 'B', body: 'Trastuzumab en monoterapia por 1 año', hint: '', is_correct: false, explanation: 'Inferior a T-DM1 en enfermedad residual postneoadyuvante.' },
              { letter: 'C', body: 'Docetaxel adyuvante en monoterapia', hint: '', is_correct: false, explanation: 'No indicado como monoterapia adyuvante.' },
              { letter: 'D', body: 'Observación clínica y seguimiento periódico', hint: '', is_correct: false, explanation: 'Inaceptable ante alto riesgo de recidiva en residuo invasivo.' },
              { letter: 'E', body: 'Pertuzumab exclusivo sin trastuzumab', hint: '', is_correct: false, explanation: 'No aprobado como monoterapia en adyuvancia.' }
            ],
            rationale: `En el ensayo KATHERINE (DOI: ${KATHERINE_DOI}), T-DM1 demostró beneficio superior frente a trastuzumab con HR 0.50 (IC 95%: 0.39 a 0.64; p < 0.001) a 3 años (88.3% vs 77.0%).`,
            guideline_ref: 'NCCN 2024 / ESMO 2024',
            trial_dois: [KATHERINE_DOI],
            notes_for_reviewer: 'Generado para prueba de integración (Q1)'
          },
          result: {
            reportedModel: 'mock-llm-katherine',
            usage: { promptTokens: 400, completionTokens: 200, totalTokens: 600 }
          }
        };
      } else if (callCount === 2) {
        return {
          data: {
            chapter_position: 2,
            tier: 1,
            competency: 'treatment_selection',
            difficulty: 2,
            stem: 'En una paciente con cáncer de mama HER2+ que inicia T-DM1 adyuvante tras cirugía en contexto de recursos óptimos [Tier 1], ¿cuál es la duración total planificada recomendada según la evidencia clínica?',
            options: [
              { letter: 'A', body: '14 ciclos de tratamiento de 3 semanas', hint: 'Régimen KATHERINE', is_correct: true, explanation: 'En KATHERINE la duración planificada fue de 14 ciclos cada 21 días.' },
              { letter: 'B', body: '6 ciclos únicamente de consolidación', hint: '', is_correct: false, explanation: 'Duración insuficiente según el estándar del estudio pivotal.' },
              { letter: 'C', body: '2 años continuos sin interrupción', hint: '', is_correct: false, explanation: 'Excede la duración validada en el ensayo KATHERINE.' },
              { letter: 'D', body: 'Hasta progresión tumoral o toxicidad inaceptable indefinidamente', hint: '', is_correct: false, explanation: 'Esquema de enfermedad avanzada, no adyuvante curativo.' },
              { letter: 'E', body: '4 ciclos seguidos de radioterapia exclusiva', hint: '', is_correct: false, explanation: 'No corresponde al esquema estándar del protocolo.' }
            ],
            rationale: `En el ensayo KATHERINE (DOI: ${KATHERINE_DOI}), los pacientes asignados a T-DM1 recibieron 14 ciclos cada 3 semanas frente a trastuzumab, con una reducción del riesgo de recurrencia invasiva con HR 0.50 (IC 95%: 0.39 a 0.64; p < 0.001).`,
            guideline_ref: 'NCCN 2024 / ESMO 2024',
            trial_dois: [KATHERINE_DOI],
            notes_for_reviewer: 'Generado para prueba de integración (Q2)'
          },
          result: {
            reportedModel: 'mock-llm-katherine',
            usage: { promptTokens: 400, completionTokens: 200, totalTokens: 600 }
          }
        };
      } else if (callCount === 3) {
        return {
          data: {
            chapter_position: 3,
            tier: 1,
            competency: 'treatment_selection',
            difficulty: 3,
            stem: 'Respecto a los resultados de eficacia del ensayo KATHERINE en cáncer de mama HER2+ con residuo tumoral postneoadyuvancia en contexto de recursos óptimos [Tier 1], ¿qué magnitud de beneficio reportó T-DM1 frente a trastuzumab?',
            options: [
              { letter: 'A', body: 'Reducción del 50% en el riesgo relativo con HR 0.50', hint: 'KATHERINE endpoint', is_correct: true, explanation: 'HR 0.50 estadísticamente significativo a favor de T-DM1.' },
              { letter: 'B', body: 'Reducción marginal no estadísticamente significativa con HR 0.95', hint: '', is_correct: false, explanation: 'Falso, el beneficio fue altamente significativo.' },
              { letter: 'C', body: 'Incremento paradójico de recurrencias con HR 1.25', hint: '', is_correct: false, explanation: 'Completamente erróneo.' },
              { letter: 'D', body: 'Beneficio restringido exclusivamente a pacientes con receptores hormonales negativos', hint: '', is_correct: false, explanation: 'El beneficio se observó independientemente del estado de receptores hormonales.' },
              { letter: 'E', body: 'Supervivencia libre de enfermedad idéntica en ambos brazos con HR 1.00', hint: '', is_correct: false, explanation: 'Incorrecto, hubo clara superioridad de T-DM1.' }
            ],
            rationale: `En el análisis del ensayo KATHERINE (DOI: ${KATHERINE_DOI}), la supervivencia libre de enfermedad invasiva a 3 años fue 88.3% con T-DM1 frente a 77.0% con trastuzumab, con HR 0.50 (IC 95%: 0.39 a 0.64; p < 0.001).`,
            guideline_ref: 'NCCN 2024 / ESMO 2024',
            trial_dois: [KATHERINE_DOI],
            notes_for_reviewer: 'Generado para prueba de integración (Q3 original)'
          },
          result: {
            reportedModel: 'mock-llm-katherine',
            usage: { promptTokens: 400, completionTokens: 200, totalTokens: 600 }
          }
        };
      } else {
        // Regeneración para la pregunta que falló
        return {
          data: {
            chapter_position: 3,
            tier: 1,
            competency: 'treatment_selection',
            difficulty: 3,
            stem: 'En cáncer de mama HER2+ con enfermedad invasiva residual tras quimioterapia y terapia anti-HER2 neoadyuvante en recursos óptimos [Tier 1], ¿cuál es el régimen adyuvante con reducción probada de recurrencia a 3 años?',
            options: [
              { letter: 'A', body: 'T-DM1 por 14 ciclos de acuerdo con KATHERINE', hint: 'Respuesta corregida', is_correct: true, explanation: 'T-DM1 reduce el riesgo de recurrencia en un 50% frente a trastuzumab.' },
              { letter: 'B', body: 'Trastuzumab con pertuzumab adyuvante sin T-DM1', hint: '', is_correct: false, explanation: 'No es el estándar de elección cuando existe enfermedad residual invasiva.' },
              { letter: 'C', body: 'Lapatinib en monoterapia oral por 1 año', hint: '', is_correct: false, explanation: 'Inferior a los anticuerpos y no indicado como reemplazo de T-DM1.' },
              { letter: 'D', body: 'Reirradiación ganglionar profiláctica exclusiva', hint: '', is_correct: false, explanation: 'No sustituye la terapia sistémica dirigida.' },
              { letter: 'E', body: 'Quimioterapia basada en antraciclinas adyuvante', hint: '', is_correct: false, explanation: 'No aporta beneficio adicional y agrega toxicidad cardíaca innecesaria.' }
            ],
            rationale: `El ensayo KATHERINE (DOI: ${KATHERINE_DOI}) demostró que T-DM1 por 14 ciclos reduce significativamente la recurrencia con HR 0.50 (IC 95%: 0.39 a 0.64; p < 0.001), alcanzando una supervivencia libre de enfermedad invasiva a 3 años de 88.3% frente a 77.0% con trastuzumab.`,
            guideline_ref: 'NCCN 2024 / ESMO 2024',
            trial_dois: [KATHERINE_DOI],
            notes_for_reviewer: 'Pregunta regenerada exitosamente con cifras verificadas'
          },
          result: {
            reportedModel: 'mock-llm-katherine',
            usage: { promptTokens: 400, completionTokens: 200, totalTokens: 600 }
          }
        };
      }
    }
  } as unknown as LlmClient;
} else {
  llmClient = new LlmClient({
    config: {
      llmBaseUrl: baseUrl,
      llmApiKey: apiKey,
      llmModel: model,
      llmMaxTokens: maxTokens
    }
  });
}

const crossrefClient = new CrossrefClient({ contactEmail });
const pubmedClient = new PubMedClient({ contactEmail });

async function runFullIntegration(): Promise<void> {
  console.log('=== PRUEBA DE INTEGRACIÓN F3.3 / F3.4 (Gen 3 -> Verify -> Regen -> Purge) ===');
  console.log(`Modo LLM: ${useMock ? 'MOCK DETERMINISTA' : `LIVE (${model})`}`);

  // Paso 0: Limpiar posibles fixtures residuales previos
  console.log('\n0. Limpiando fixtures previos...');
  const { data: oldJobs } = await supabase
    .from('generation_jobs')
    .select('id, scope')
    .contains('scope', { is_fixture: true });

  for (const j of oldJobs || []) {
    try {
      await purgeJob(j.id, supabase);
    } catch {
      // Ignorar
    }
  }
  await supabase.from('content_sources').delete().like('name', '%FIXTURE%');

  // Paso 1: Crear fuente FIXTURE autorizada en content_sources
  console.log('1. Creando fuente FIXTURE autorizada en content_sources...');
  const { data: fixtureSource, error: srcErr } = await supabase
    .from('content_sources')
    .insert({
      kind: 'guideline',
      name: '[FIXTURE] Guía NCCN/ESMO HER2+ Temprano (Prueba F3.3-F3.4)',
      version: 'v.2026.1',
      authorized: true,
      notes:
        'Evidencia oficial de referencia obligatoria: Ensayo KATHERINE (DOI: 10.1056/NEJMoa1814017). ' +
        'Demostró que T-DM1 adyuvante en enfermedad residual post-neoadyuvancia reduce el riesgo con HR 0.50 (IC 95%: 0.39 a 0.64; p < 0.001) a 3 años (88.3% vs 77.0%).'
    })
    .select('id, name')
    .single();

  if (srcErr) throw new Error(`Error creando fuente fixture: ${srcErr.message}`);
  console.log(`-> Fuente creada: ${fixtureSource.name} (${fixtureSource.id})`);

  // Paso 1b: Asegurar que el ensayo KATHERINE está registrado en trials
  let createdTrialId: string | null = null;
  const { data: existingTrial } = await supabase
    .from('trials')
    .select('id')
    .eq('doi', KATHERINE_DOI)
    .maybeSingle();

  if (!existingTrial) {
    console.log('1b. Registrando ensayo KATHERINE en trials para comprobación...');
    const { data: newTrial } = await supabase
      .from('trials')
      .insert({
        acronym: 'KATHERINE',
        name: 'KATHERINE (T-DM1 adyuvante)',
        title: 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer',
        year: 2019,
        phase: 'III',
        primary_endpoint: 'iDFS',
        doi: KATHERINE_DOI,
        status: 'published'
      })
      .select('id')
      .single();
    createdTrialId = newTrial?.id ?? null;
  }

  const jobsToPurge: string[] = [];

  try {
    // Paso 2: Generar 3 preguntas con pipeline gen
    console.log('\n2. Ejecutando pipeline gen pregunta_control --scenario her2-temprano --count 3 --tier 1 --fixture...');
    const genReport = await generateContent({
      type: 'pregunta_control',
      scenarioSlug: 'her2-temprano',
      count: 3,
      tier: 1,
      isFixture: true,
      client: supabase,
      llmClient
    });

    if (!genReport.jobId || genReport.createdCount !== 3) {
      throw new Error(`Se esperaban 3 preguntas creadas, se obtuvieron: ${genReport.createdCount}`);
    }
    jobsToPurge.push(genReport.jobId);
    console.log(`-> Generadas 3 preguntas exitosamente. Job ID inicial: ${genReport.jobId}`);

    // Paso 3: Consultar las preguntas generadas en draft_ai
    const { data: initialQuestions, error: fetchErr } = await supabase
      .from('questions')
      .select('id, stem, rationale, status, generation_job_id, question_options(letter, is_correct, explanation)')
      .eq('generation_job_id', genReport.jobId)
      .order('created_at', { ascending: true });

    if (fetchErr || !initialQuestions || initialQuestions.length !== 3) {
      throw new Error(`Se esperaban 3 preguntas en draft_ai en la BD: ${fetchErr?.message}`);
    }

    console.log('\n3. Preguntas en draft_ai antes de verify:');
    initialQuestions.forEach((q, idx) => {
      console.log(`   [#${idx + 1}] ID: ${q.id} | Status: ${q.status}`);
    });

    // Paso 4: Para probar la regeneración (F3.4), alteramos una cifra en la pregunta #3
    // para que falle intencionalmente numbers_match_abstract en el primer verify
    const q3 = initialQuestions[2];
    console.log(`\n4. Alterando cifra en Pregunta #3 (${q3.id}) para provocar fallo en verificador y forzar regeneración...`);
    const tamperedRationale = q3.rationale + ` (En el ensayo KATHERINE se reportó HR 0.42 ficticio).`;
    await supabase.from('questions').update({ rationale: tamperedRationale }).eq('id', q3.id);
    console.log('-> Rationale alterado con cifra inexistente (HR 0.42).');

    // Paso 5: Ejecutar pipeline verify
    console.log('\n5. Ejecutando pipeline verify sobre el job...');
    const verifyReport = await verifyDraftAi({
      jobId: genReport.jobId,
      client: supabase,
      crossrefClient,
      pubmedClient,
      llmClient,
      maxRegenAttempts: 2
    });

    console.log(`\n-> Verificación completada:`);
    console.log(`   Total procesadas:    ${verifyReport.totalProcessed}`);
    console.log(`   Auto-verified:       ${verifyReport.autoVerified}`);
    console.log(`   Regeneraciones:      ${verifyReport.regenerated}`);
    console.log(`   Changes requested:   ${verifyReport.changesRequested}`);

    if (verifyReport.regenerated < 1) {
      throw new Error(`Se esperaba al menos 1 regeneración automática, hubo: ${verifyReport.regenerated}`);
    }

    // Paso 6: Verificar estados finales en Supabase
    console.log('\n6. Verificando estados finales en Supabase...');

    // Pregunta 1 y 2 deben estar auto_verified
    const { data: q1Db } = await supabase.from('questions').select('id, status').eq('id', initialQuestions[0].id).single();
    const { data: q2Db } = await supabase.from('questions').select('id, status').eq('id', initialQuestions[1].id).single();

    console.log(`   Pregunta #1 (${q1Db?.id}): ${q1Db?.status}`);
    console.log(`   Pregunta #2 (${q2Db?.id}): ${q2Db?.status}`);
    if (q1Db?.status !== 'auto_verified' || q2Db?.status !== 'auto_verified') {
      throw new Error(`Las preguntas #1 y #2 debían quedar 'auto_verified'`);
    }

    // Pregunta 3 alterada debe haber quedado 'rejected'
    const { data: q3Db } = await supabase.from('questions').select('id, status, review_note').eq('id', q3.id).single();
    console.log(`   Pregunta #3 alterada (${q3Db?.id}): ${q3Db?.status} (nota: ${q3Db?.review_note?.slice(0, 60)}...)`);
    if (q3Db?.status !== 'rejected') {
      throw new Error(`La pregunta alterada #3 debía quedar 'rejected', quedó en: ${q3Db?.status}`);
    }

    // Debe existir un job de regeneración con regenerate_of = q3.id
    const { data: regenJobs } = await supabase
      .from('generation_jobs')
      .select('id, status, regenerate_of, regenerate_note, scope')
      .eq('regenerate_of', q3.id);

    if (!regenJobs || regenJobs.length === 0) {
      throw new Error('No se encontró el job de regeneración con regenerate_of = q3.id');
    }
    const regenJob = regenJobs[0];
    jobsToPurge.push(regenJob.id);
    console.log(`   Job de regeneración encontrado: ${regenJob.id} (regenerate_of: ${regenJob.regenerate_of})`);

    // Debe existir la nueva pregunta regenerada asociada al regenJob con status auto_verified
    const { data: newQuestions } = await supabase
      .from('questions')
      .select('id, status, version, generation_job_id')
      .eq('generation_job_id', regenJob.id);

    if (!newQuestions || newQuestions.length === 0) {
      throw new Error('No se encontró la pregunta reemplazante del job de regeneración');
    }
    const newQ = newQuestions[0];
    console.log(`   Pregunta reemplazante (#4) (${newQ.id}): status = ${newQ.status}, version = ${newQ.version}`);
    if (newQ.status !== 'auto_verified') {
      throw new Error(`La pregunta reemplazante debía quedar en 'auto_verified', está en: ${newQ.status}`);
    }

    // Comprobar eventos en review_events
    const { data: events } = await supabase
      .from('review_events')
      .select('id, entity_id, from_status, to_status, note')
      .in('entity_id', [initialQuestions[0].id, initialQuestions[1].id, q3.id, newQ.id]);

    console.log(`   Total eventos de revisión registrados: ${events?.length || 0}`);
    if (!events || events.length < 3) {
      throw new Error(`Se esperaban al menos 3 eventos de revisión, se encontraron: ${events?.length}`);
    }

    // Comprobar verification_checks registrados
    const { count: checksCount } = await supabase
      .from('verification_checks')
      .select('id', { count: 'exact', head: true });

    console.log(`   Total verificaciones en verification_checks: ${checksCount}`);

    console.log('\n-> ¡TODAS LAS COMPROBACIONES DE ESTADO FUERON EXITOSAS!');

    // Paso 7: Purga con pipeline purge
    console.log('\n7. Purgando datos de prueba con pipeline purge...');
    for (const jId of jobsToPurge) {
      console.log(`   Purgando job ${jId}...`);
      const purgeRes = await purgeJob(jId, supabase);
      console.log(`   -> Purgadas ${purgeRes.purgedQuestions} preguntas, job: ${purgeRes.purgedJob}`);
    }

    console.log('-> Purga completada.');
  } finally {
    // Paso 8: Limpieza de fuentes y trials fixture
    console.log('\n8. Limpieza final de fuentes y registros fixture...');
    for (const jId of jobsToPurge) {
      try {
        await purgeJob(jId, supabase);
      } catch {
        // Ignorar si ya fue purgado
      }
    }
    await supabase.from('content_sources').delete().eq('id', fixtureSource.id);
    if (createdTrialId) {
      await supabase.from('trials').delete().eq('id', createdTrialId);
    }
    console.log('-> Limpieza final completada.');
  }

  console.log('\n=== ¡FLUJO COMPLETO F3.3 / F3.4 COMPLETADO EXITOSAMENTE! ===\n');
}

runFullIntegration().catch((err) => {
  console.error('\n*** ERROR EN INTEGRACIÓN F3.3/F3.4 ***\n', err);
  process.exit(1);
});
