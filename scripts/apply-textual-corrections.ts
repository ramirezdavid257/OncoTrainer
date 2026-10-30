import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

const EDITOR_ID = '00000000-0000-0000-0000-0000000000e2';

async function main() {
  const supabase = createPipelineSupabaseClient();
  const now = new Date().toISOString();

  console.log('[apply-textual-corrections] Iniciando correcciones textuales en la base local...');

  // =========================================================================
  // 1. Caso "HER2+ con enfermedad residual invasiva tras neoadyuvancia"
  // =========================================================================
  {
    const title = 'HER2+ con enfermedad residual invasiva tras neoadyuvancia';
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('id, title, status, version')
      .eq('title', title)
      .single();

    if (qErr || !q) throw new Error(`No se encontró el caso 1: ${qErr?.message}`);

    // Buscar opción "Trastuzumab deruxtecan por 1 año." por contenido
    const { data: opts, error: oErr } = await supabase
      .from('question_options')
      .select('letter, body, explanation')
      .eq('question_id', q.id);

    if (oErr || !opts) throw new Error(`Error buscando opciones de caso 1: ${oErr?.message}`);

    const tdxdOpt = opts.find((o) => o.body.toLowerCase().includes('deruxtecan'));
    if (!tdxdOpt) throw new Error(`No se encontró opción T-DXd en caso 1`);

    const newExplanation =
      'Incorrecta. En DESTINY-Breast05, trastuzumab deruxtecan superó a T-DM1 solo en enfermedad residual de alto riesgo: tumores inoperables al diagnóstico (cT4 N0-3 o cT1-3 N2-3) o ganglios axilares positivos tras la neoadyuvancia (ypN1-3). Esta paciente (cT2 cN0, ypN0) no cumple esos criterios; el estándar respaldado sigue siendo T-DM1 según KATHERINE.';

    await supabase
      .from('question_options')
      .update({ explanation: newExplanation })
      .eq('question_id', q.id)
      .eq('letter', tdxdOpt.letter);

    await supabase
      .from('questions')
      .update({
        human_edited_at: now,
        status: 'draft_ai',
        reviewed_by: EDITOR_ID,
        review_note: 'Corrección textual 1: Actualizada explicación de opción T-DXd según asignación 2026-10-30.'
      })
      .eq('id', q.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: q.id,
      version: q.version,
      from_status: q.status || 'auto_verified',
      to_status: 'draft_ai',
      actor: EDITOR_ID,
      actor_type: 'user',
      note: 'Corrección textual 1: Actualizada explicación de opción T-DXd según asignación 2026-10-30.',
      created_at: now
    });

    console.log(`[OK] Caso 1 ('${title}') actualizado.`);
  }

  // =========================================================================
  // 2. Caso "Duración de trastuzumab con suministro restringido"
  // =========================================================================
  {
    const title = 'Duración de trastuzumab con suministro restringido';
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('id, title, status, version')
      .eq('title', title)
      .single();

    if (qErr || !q) throw new Error(`No se encontró el caso 2: ${qErr?.message}`);

    const { data: opts, error: oErr } = await supabase
      .from('question_options')
      .select('letter, body, hint, explanation, is_correct')
      .eq('question_id', q.id);

    if (oErr || !opts) throw new Error(`Error buscando opciones de caso 2: ${oErr?.message}`);

    // 2.1 Opción 12 meses
    const opt12m = opts.find(
      (o) => o.body.includes('12 meses') || o.body.includes('desabastecimiento')
    );
    if (!opt12m) throw new Error(`No se encontró opción 12 meses en caso 2`);

    await supabase
      .from('question_options')
      .update({
        body: 'Completar 12 meses de trastuzumab con control de la FEVI cada 3 meses.',
        hint: 'Estándar con recursos óptimos',
        explanation:
          'Incorrecta en este contexto. Es el estándar con recursos óptimos, y una FEVI de 54 % con un descenso menor de 10 puntos permitiría continuar con vigilancia. Sin embargo, con el suministro racionado y una paciente de bajo riesgo (pT1c pN0, RE+), 6 meses es no inferior y libera el fármaco para pacientes de mayor riesgo.'
      })
      .eq('question_id', q.id)
      .eq('letter', opt12m.letter);

    // 2.2 Opción correcta 6 meses
    const optCorrect = opts.find((o) => o.is_correct);
    if (!optCorrect) throw new Error(`No se encontró opción correcta en caso 2`);

    await supabase
      .from('question_options')
      .update({
        explanation:
          'Correcta. En PERSEPHONE, 6 meses de trastuzumab fueron no inferiores a 12 meses en supervivencia libre de enfermedad, con menos cardiotoxicidad. La FEVI de 54 % no obliga a suspender; la decisión se apoya en el racionamiento y en el bajo riesgo de la paciente, y se mantiene el control de la FEVI.'
      })
      .eq('question_id', q.id)
      .eq('letter', optCorrect.letter);

    await supabase
      .from('questions')
      .update({
        human_edited_at: now,
        status: 'draft_ai',
        reviewed_by: EDITOR_ID,
        review_note: 'Corrección textual 2: Ajuste de opción 12m y explicación de correcta PERSEPHONE.'
      })
      .eq('id', q.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: q.id,
      version: q.version,
      from_status: q.status || 'auto_verified',
      to_status: 'draft_ai',
      actor: EDITOR_ID,
      actor_type: 'user',
      note: 'Corrección textual 2: Ajuste de opción 12m y explicación de correcta PERSEPHONE.',
      created_at: now
    });

    console.log(`[OK] Caso 2 ('${title}') actualizado.`);
  }

  // =========================================================================
  // 3. Caso "Enfermedad residual en HER2+ con receptores hormonales positivos"
  // =========================================================================
  {
    const title = 'Enfermedad residual en HER2+ con receptores hormonales positivos';
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('id, title, status, version, vignette')
      .eq('title', title)
      .single();

    if (qErr || !q) throw new Error(`No se encontró el caso 3: ${qErr?.message}`);

    // Eliminar la oración "Recibirá radioterapia de pared según indicación posmastectomía."
    let cleanVignette = q.vignette.replace(
      'Recibirá radioterapia de pared según indicación posmastectomía.',
      ''
    );
    // Limpiar posibles espacios dobles
    cleanVignette = cleanVignette.replace(/\s{2,}/g, ' ').trim();

    const { data: opts, error: oErr } = await supabase
      .from('question_options')
      .select('letter, body, explanation, is_correct')
      .eq('question_id', q.id);

    if (oErr || !opts) throw new Error(`Error buscando opciones de caso 3: ${oErr?.message}`);

    const optCorrect = opts.find((o) => o.is_correct);
    if (!optCorrect) throw new Error(`No se encontró opción correcta en caso 3`);

    await supabase
      .from('question_options')
      .update({
        body: 'T-DM1 por 14 ciclos junto con un inhibidor de aromatasa.',
        explanation:
          'Correcta. Ante enfermedad residual se indica T-DM1; los receptores hormonales positivos agregan hormonoterapia, que puede iniciarse junto con T-DM1.'
      })
      .eq('question_id', q.id)
      .eq('letter', optCorrect.letter);

    await supabase
      .from('questions')
      .update({
        vignette: cleanVignette,
        human_edited_at: now,
        status: 'draft_ai',
        reviewed_by: EDITOR_ID,
        review_note: 'Corrección textual 3: Retiro de radioterapia posmastectomía y ajuste de opción correcta.'
      })
      .eq('id', q.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: q.id,
      version: q.version,
      from_status: q.status || 'auto_verified',
      to_status: 'draft_ai',
      actor: EDITOR_ID,
      actor_type: 'user',
      note: 'Corrección textual 3: Retiro de radioterapia posmastectomía y ajuste de opción correcta.',
      created_at: now
    });

    console.log(`[OK] Caso 3 ('${title}') actualizado.`);
  }

  // =========================================================================
  // 4. Caso "HER2+ pequeño con ganglios negativos: ¿doble bloqueo?"
  // =========================================================================
  {
    const title = 'HER2+ pequeño con ganglios negativos: ¿doble bloqueo?';
    const { data: q, error: qErr } = await supabase
      .from('questions')
      .select('id, title, status, version')
      .eq('title', title)
      .single();

    if (qErr || !q) throw new Error(`No se encontró el caso 4: ${qErr?.message}`);

    const newRationale =
      'En APT (n = 406), pacientes con tumores HER2+ de hasta 3 cm y ganglios negativos tratadas con paclitaxel semanal y trastuzumab tuvieron una iDFS a 3 años de 98.7 % (IC 95 % 97.6 a 99.8). En la cohorte con ganglios negativos de APHINITY, pertuzumab no mejoró la iDFS (HR 1.13; IC 95 % 0.68 a 1.86; P=0.64).';

    await supabase
      .from('questions')
      .update({
        rationale: newRationale,
        human_edited_at: now,
        status: 'draft_ai',
        reviewed_by: EDITOR_ID,
        review_note: 'Corrección textual 4: Rationale literal sin DOIs contrastando APT y APHINITY.'
      })
      .eq('id', q.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: q.id,
      version: q.version,
      from_status: q.status || 'auto_verified',
      to_status: 'draft_ai',
      actor: EDITOR_ID,
      actor_type: 'user',
      note: 'Corrección textual 4: Rationale literal sin DOIs contrastando APT y APHINITY.',
      created_at: now
    });

    console.log(`[OK] Caso 4 ('${title}') actualizado.`);
  }

  console.log('[apply-textual-corrections] Todas las correcciones textuales fueron aplicadas con éxito.');
}

main().catch(console.error);
