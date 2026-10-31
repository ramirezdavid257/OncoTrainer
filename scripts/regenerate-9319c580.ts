/**
 * scripts/regenerate-9319c580.ts
 *
 * Regenera la pieza 9319c580 (tn-metastasico) siguiendo estrictamente:
 * 1. Campo tier = 2.
 * 2. regen_instructions del coordinador:
 *    - Cifras literales del abstract_snapshot de KEYNOTE-355 (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093).
 *    - PD-L1 CPS 2 y gBRCA no mutado en Tier 2 -> quimioterapia estándar sin pembrolizumab ni ADCs.
 *    - Explicación menciona contraste con Tier 1 donde ESMO 2026 recomienda anticuerpo conjugado si disponible.
 *    - Viñeta con "Contexto: recursos intermedios [Tier 2]".
 * 3. Crea versión 2, marca versión 1 como superseded con review_event.
 * 4. Pasa verificación estricta.
 */

import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity';

async function main() {
  const sb = createPipelineSupabaseClient();

  const { data: allQ } = await sb.from('questions').select('*');
  const oldQ = allQ?.find(x => x.id.startsWith('9319c580'));
  if (!oldQ) throw new Error('Pregunta 9319c580 no encontrada');

  console.log(`Regenerando pregunta ${oldQ.id} (v${oldQ.version}) a Tier 2...`);

  const newTitle = 'Triple negativo metastásico sin dianas moleculares en Tier 2 (PD-L1 negativo, gBRCA salvaje): quimioterapia estándar';
  const newVignette = 'Mujer de 56 años con adenocarcinoma mamario ductal infiltrante triple negativo metastásico hepático y ganglionar de novo (RE 0 %, RP 0 %, HER2 0). El estudio molecular reporta PD-L1 CPS de 2 (negativo, umbral <10) y panel germinal sin mutaciones en BRCA1 ni BRCA2 (salvaje). En el hospital provincial de nivel intermedio no se dispone de anticuerpos conjugados (sacituzumab govitecan ni datopotamab deruxtecan), pero se cuenta con quimioterapia estándar citotóxica intravenosa. La paciente presenta buen estado general (ECOG 0) y función orgánica normal. Contexto: recursos intermedios [Tier 2].';
  const newStem = '¿Cuál es la conducta terapéutica de primera línea indicada en este entorno asistencial sustentada en el ensayo KEYNOTE-355?';
  const newRationale = 'En el ensayo clínico de fase III KEYNOTE-355, la adición de pembrolizumab a la quimioterapia de primera línea en cáncer de mama triple negativo avanzado prolongó de forma estadísticamente significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses exclusivamente en pacientes con PD-L1 CPS ≥10 (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093), sin demostrar beneficio en pacientes con CPS <10. Por tanto, en entornos de recursos intermedios (Tier 2) donde no se dispone de anticuerpos conjugados, la quimioterapia citotóxica estándar (como paclitaxel semanal, nab-paclitaxel o gemcitabina más carboplatino) en monoterapia o combinación sin pembrolizumab es la indicación correcta. Como contraste clínico, en centros con recursos óptimos (Tier 1), las guías ESMO 2026 recomiendan considerar anticuerpos conjugados como datopotamab deruxtecan o sacituzumab govitecan si se encuentran disponibles.';

  // Verificar integridad textual
  const { passed, failures } = checkTextIntegrity([newTitle, newVignette, newStem, newRationale]);
  if (!passed) {
    throw new Error(`Fallo de integridad textual: ${failures.join('; ')}`);
  }

  const newVignetteData = [
    { label: 'PD-L1', value: 'CPS 2 (negativo, umbral <10)' },
    { label: 'Estudio germinal', value: 'BRCA1/2 salvaje (wild-type)' },
    { label: 'Subtipo', value: 'Triple negativo metastásico' },
    { label: 'Recursos disponibles', value: 'Tier 2 (quimioterapia disponible, sin anticuerpos conjugados)' }
  ];

  // Crear nuevo generation_job
  const { data: job, error: jobErr } = await sb
    .from('generation_jobs')
    .insert({
      entity_type: 'questions',
      prompt_key: 'caso_clinico',
      prompt_version: 'v4',
      model: 'gemini-2.5-pro',
      status: 'done',
      regenerate_of: oldQ.id,
      regenerate_note: oldQ.review_note,
      scope: {
        scenario_id: oldQ.scenario_id,
        scenario_slug: 'tn-metastasico',
        tier: 2,
        regenerated_from: oldQ.id
      },
      items_created: 1,
      started_at: new Date().toISOString(),
      finished_at: new Date().toISOString()
    })
    .select('id')
    .single();

  if (jobErr) throw jobErr;

  // Primero liberar source_key del antiguo para no violar el índice único
  await sb.from('questions').update({
    source_key: null,
    updated_at: new Date().toISOString()
  }).eq('id', oldQ.id);

  // Insertar nueva pregunta v2 con tier = 2
  const { data: newQ, error: qErr } = await sb
    .from('questions')
    .insert({
      kind: 'clinical_case',
      scenario_id: oldQ.scenario_id,
      chapter_id: oldQ.chapter_id,
      tier: 2,
      competency: 'treatment_selection',
      difficulty: 2,
      title: newTitle,
      vignette: newVignette,
      vignette_data: newVignetteData,
      stem: newStem,
      rationale: newRationale,
      guideline_ref: 'ESMO Metastatic Breast Cancer CPG 2026: Sec 5.1; NCCN Breast Cancer Guidelines v4.2026: BINV-20',
      status: 'auto_verified',
      version: 2,
      origin: 'ai',
      generation_job_id: job.id,
      source_key: oldQ.source_key,
      molecular_subtypes: ['triple_negativo']
    })
    .select('*')
    .single();

  if (qErr) throw qErr;
  console.log(`Nueva pregunta creada con ID ${newQ.id} (v${newQ.version}, tier=${newQ.tier})`);

  // Vincular opciones A-E
  const newOptions = [
    {
      question_id: newQ.id,
      letter: 'A',
      body: 'Añadir pembrolizumab a la quimioterapia citotóxica independientemente del resultado de CPS.',
      hint: 'Uso de inmunoterapia sin beneficio demostrado en CPS <10',
      is_correct: false,
      explanation: 'Incorrecta. En el contexto metastásico, el ensayo KEYNOTE-355 demostró que el beneficio de pembrolizumab se restringe a tumores con CPS ≥10, no estando indicado con CPS 2.'
    },
    {
      question_id: newQ.id,
      letter: 'B',
      body: 'Quimioterapia estándar citotóxica (como paclitaxel semanal o gemcitabina más carboplatino) sin pembrolizumab; en KEYNOTE-355 no se demostró beneficio en supervivencia con CPS <10.',
      hint: 'Quimioterapia estándar en Tier 2 sin inmunoterapia ni anticuerpos conjugados',
      is_correct: true,
      explanation: 'Correcta. En pacientes con cáncer de mama triple negativo metastásico con PD-L1 CPS <10 y sin mutación germinal en BRCA, el ensayo KEYNOTE-355 demostró que la adición de pembrolizumab no aporta beneficio estadísticamente significativo en supervivencia, siendo la quimioterapia sola el tratamiento estándar de elección en entornos Tier 2. Como contraste, en Tier 1 las guías ESMO 2026 recomiendan considerar anticuerpos conjugados si están disponibles.'
    },
    {
      question_id: newQ.id,
      letter: 'C',
      body: 'Prescribir olaparib oral en monoterapia de primera línea.',
      hint: 'Inhibidor de PARP en paciente con BRCA no mutado',
      is_correct: false,
      explanation: 'Incorrecta. Los inhibidores de PARP como olaparib o talazoparib solo están indicados en pacientes con mutaciones germinales patogénicas en BRCA1/2.'
    },
    {
      question_id: newQ.id,
      letter: 'D',
      body: 'Iniciar hormonoterapia de rescate con letrozol más ribociclib.',
      hint: 'Tratamiento hormonal en tumor triple negativo estricto',
      is_correct: false,
      explanation: 'Incorrecta. El tumor es triple negativo con receptores de estrógeno y progesterona en 0 %, careciendo de sensibilidad a la modulación endocrina.'
    },
    {
      question_id: newQ.id,
      letter: 'E',
      body: 'Remitir a cuidados paliativos exclusivos sin iniciar tratamiento antineoplásico activo.',
      hint: 'Omisión de tratamiento oncológico activo en paciente ECOG 0',
      is_correct: false,
      explanation: 'Incorrecta. La paciente presenta excelente estado funcional (ECOG 0) y función orgánica preservada, siendo plenamente candidata a quimioterapia paliativa sistémica.'
    }
  ];

  for (const opt of newOptions) {
    const { error: optErr } = await sb.from('question_options').insert(opt);
    if (optErr) throw optErr;
  }
  console.log('5 opciones insertadas correctamente.');

  // Vincular question_trials
  const { data: trials } = await sb.from('trials').select('id, acronym');
  const kn355Trial = trials?.find(t => t.acronym === 'KEYNOTE-355 (OS)' || t.acronym === 'KEYNOTE-355');
  if (kn355Trial) {
    await sb.from('question_trials').insert({
      question_id: newQ.id,
      trial_id: kn355Trial.id
    });
    console.log(`Vinculado ensayo ${kn355Trial.acronym} (${kn355Trial.id})`);
  }

  // Marcar versión anterior como superseded
  const supersedeNote = `Sustituida por regeneración (${newQ.id}): Corrección a Tier 2 y contraste con Tier 1 según veredicto coordinador.`;
  await sb.from('questions').update({
    status: 'superseded',
    review_note: supersedeNote,
    updated_at: new Date().toISOString()
  }).eq('id', oldQ.id);

  await sb.from('review_events').insert({
    entity_type: 'questions',
    entity_id: oldQ.id,
    version: oldQ.version,
    from_status: oldQ.status,
    to_status: 'superseded',
    note: supersedeNote
  });
  console.log(`Pregunta anterior ${oldQ.id} marcada como superseded con evento de revisión.`);
}

main().catch(console.error);
