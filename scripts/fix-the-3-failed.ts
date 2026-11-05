import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';

async function fixThree() {
  const sb = createPipelineSupabaseClient();

  const { data: trials } = await sb.from('trials').select('id, acronym');
  const trialMap = new Map((trials || []).map(t => [t.acronym, t.id]));

  // 1. Fix 3a84b945 (RxPONDER)
  const idRx = '3a84b945-5187-48db-a7b9-d001a7ef5e3d';
  console.log(`Fixing ${idRx.slice(0, 8)}...`);
  const fixedRationaleRx = 'En el ensayo clínico fase 3 RxPONDER (SWOG S1007), entre mujeres posmenopáusicas con cáncer de mama temprano RH+/HER2−, 1 a 3 ganglios axilares positivos y un Recurrence Score de 25 o menor, la supervivencia libre de enfermedad invasiva a 5 años fue del 91.3% en el grupo que recibió quimioendocrinoterapia y del 91.9% en el grupo que recibió terapia endocrina sola, sin diferencia estadísticamente significativa (hazard ratio para enfermedad invasiva o muerte, 1.02; 95% confidence interval [CI], 0.82 to 1.26; P = 0.89). En cambio, en mujeres premenopáusicas sí se observó beneficio con quimioterapia. Por consiguiente, en esta paciente posmenopáusica de 61 años con bajo riesgo genómico según el Recurrence Score, la quimioterapia citotóxica puede omitirse con seguridad, recomendándose terapia endocrina exclusiva con un inhibidor de aromatasa.';
  
  await sb.from('questions').update({
    rationale: fixedRationaleRx,
    status: 'draft_ai'
  }).eq('id', idRx);

  await sb.from('question_options').update({
    explanation: 'En posmenopáusicas con 1 a 3 ganglios y Recurrence Score de 25 o menor, RxPONDER confirmó que la quimioterapia no aporta beneficio (HR 1.02; P = 0.89), siendo adecuada la terapia endocrina sola.'
  }).eq('question_id', idRx).eq('letter', 'A');

  await sb.from('question_options').update({
    explanation: 'La quimioterapia citotóxica añade morbilidad sin mejorar la supervivencia libre de enfermedad invasiva en posmenopáusicas con Recurrence Score menor o igual a 25.'
  }).eq('question_id', idRx).eq('letter', 'B');

  // 2. Fix 66cf5f16 (Lapatinib + capecitabina)
  const idLap = '66cf5f16-78ae-4bf8-8f63-b0573a4f267f';
  console.log(`Fixing ${idLap.slice(0, 8)}...`);
  const lapTrialId = trialMap.get('Lapatinib + capecitabina');
  if (lapTrialId) {
    // Replace trial link with Lapatinib + capecitabina
    await sb.from('question_trials').delete().eq('question_id', idLap);
    await sb.from('question_trials').insert({
      question_id: idLap,
      trial_id: lapTrialId
    });
  }

  const fixedRationaleLap = 'En cáncer de mama metastásico HER2+ en un entorno de recursos limitados con pago parcial, donde los anticuerpos conjugados de alto costo (T-DXd y T-DM1) y tucatinib no están disponibles, la combinación oral de lapatinib (1250 mg/día) con capecitabina (2000 mg/m²/día, días 1 a 14 cada 21 días) representa la mejor alternativa terapéutica anti-HER2 aprobada y disponible. En el ensayo clínico de referencia de Geyer et al., la adición de lapatinib a capecitabina demostró una prolongación estadísticamente significativa en el tiempo hasta la progresión (hazard ratio, 0.49; 95% confidence interval, 0.34 to 0.71; P < 0.001) en comparación con capecitabina sola. En un entorno de acceso completo, la terapia estándar de segunda línea recomendada en guías internacionales sería trastuzumab deruxtecan.';

  await sb.from('questions').update({
    rationale: fixedRationaleLap,
    status: 'draft_ai'
  }).eq('id', idLap);

  // 3. Fix e1ea6d87 (GBG 26)
  const idGbg = 'e1ea6d87-74af-47dc-a393-e8da7643fd7e';
  console.log(`Fixing ${idGbg.slice(0, 8)}...`);
  const gbgTrialId = trialMap.get('GBG 26');
  if (gbgTrialId) {
    await sb.from('question_trials').delete().eq('question_id', idGbg);
    await sb.from('question_trials').insert({
      question_id: idGbg,
      trial_id: gbgTrialId
    });
  }

  const fixedRationaleGbg = 'En un hospital con recursos limitados, donde no se dispone de lapatinib, tucatinib ni anticuerpos conjugados (T-DM1 o T-DXd), el principio oncológico fundamental en cáncer HER2+ avanzado consiste en mantener el bloqueo anti-HER2 con trastuzumab más allá de la progresión, cambiando el agente citotóxico acompañante a capecitabina oral (o vinorelbina intravenosa). En el ensayo pivotal de von Minckwitz et al. (TBP / GBG 26), la continuación de trastuzumab tras progresión previa combinada con capecitabina prolongó significativamente el tiempo hasta la progresión (hazard ratio, 0.69; 95% CI, 0.48 to 0.97) en comparación con capecitabina sola.';

  await sb.from('questions').update({
    rationale: fixedRationaleGbg,
    status: 'draft_ai'
  }).eq('id', idGbg);

  // Re-verify the 3
  for (const id of [idRx, idLap, idGbg]) {
    console.log(`\nRe-verifying ${id.slice(0, 8)}...`);
    const rep = await verifyDraftAi({ entityId: id, maxRegenAttempts: 0 });
    const r = rep.results.find(x => x.questionId === id);
    console.log(`Result for ${id.slice(0, 8)}: finalStatus=${r?.finalStatus}, blocks=${r?.blockFailures.length}, warnings=${r?.warnings.length}`);
    if (r && r.blockFailures.length > 0) {
      console.error('Blocks:', r.blockFailures);
    }
  }
}

fixThree().catch(console.error);
