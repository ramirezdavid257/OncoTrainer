import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';

interface OptionDef {
  letter: string;
  body: string;
  hint?: string | null;
  is_correct: boolean;
  explanation: string;
}

interface NewQuestionDef {
  previousId: string;
  scenarioSlug: string;
  title: string;
  vignette: string;
  vignetteData: Array<{ label: string; value: string }>;
  stem: string;
  rationale: string;
  guidelineRef: string;
  tier: number;
  difficulty: number;
  competency: string;
  molecularSubtypes: string[];
  trialAcronym: string;
  trialDoi: string;
  options: OptionDef[];
}

const itemsToRegen: NewQuestionDef[] = [
  {
    previousId: '8a54306f-2e21-4e42-b1c3-468363f803ac',
    scenarioSlug: 'rh-her2neg-temprano',
    title: 'Adyuvancia con olaparib en carcinoma mamario RH+/HER2- con gBRCA y residual de alto riesgo tras neoadyuvancia',
    vignette: 'Mujer de 39 años, premenopáusica, con mutación patogénica germinal confirmada en BRCA1, diagnosticada con carcinoma mamario estadio IIIA (cT3 cN1 M0) RH+/HER2− (RE 80%, RP 40%, HER2 1+, grado 3). Recibe quimioterapia neoadyuvante con 4 ciclos de AC dosis densa seguidos de 4 ciclos de paclitaxel. En la cirugía definitiva (mastectomía con vaciamiento axilar), el estudio patológico demuestra enfermedad residual invasiva: ypT2 ypN1a (tumor residual de 2.8 cm, 2 de 14 ganglios con metástasis), con puntaje CPS+EG de 3. Contexto: Recursos limitados con pago parcial.',
    vignetteData: [
      { label: 'Edad', value: '39 años' },
      { label: 'Estado menopáusico', value: 'Premenopáusica' },
      { label: 'Estadio clínico inicial', value: 'IIIA (cT3 cN1 M0)' },
      { label: 'Biomarcadores', value: 'RE 80%, RP 40%, HER2 1+, grado 3' },
      { label: 'Mutación', value: 'gBRCA1 patogénica' },
      { label: 'Estadio patológico post-neoadyuvancia', value: 'ypT2 ypN1a' },
      { label: 'Puntaje CPS+EG', value: '3' },
      { label: 'Contexto de recursos', value: 'Recursos limitados con pago parcial' }
    ],
    stem: '¿Cuál es el tratamiento adyuvante sistémico de elección recomendado para reducir el riesgo de recurrencia invasiva según el ensayo clínico OlympiA?',
    rationale: 'En mujeres premenopáusicas con carcinoma mamario temprano RH+/HER2− (RE 80%, RP 40%, grado 3) con mutación patogénica germinal en BRCA1 que presentan enfermedad residual invasiva post-neoadyuvancia ypT2 ypN1a y puntaje CPS+EG de 3 (derivado de estadio clínico inicial IIIA [cT3 cN1 M0], grado 3 y estado de receptores hormonales), el ensayo fase 3 OlympiA validó el uso de olaparib oral (300 mg cada 12 horas) durante 1 año en adición al tratamiento endocrino estándar. En el análisis intermedio preespecificado con mediana de seguimiento de 2.5 años, olaparib logró una supervivencia libre de enfermedad invasiva a 3 años de 85.9% frente a 77.1% con placebo (diferencia, 8.8 puntos porcentuales; IC 95%: 4.5 a 13.0; HR 0.58; IC 99.5%: 0.41 a 0.82; P < 0.001) y supervivencia libre de enfermedad a distancia a 3 años de 87.5% frente a 80.4% (diferencia, 7.1 puntos porcentuales; IC 95%: 3.0 a 11.1; HR 0.57; IC 99.5%: 0.39 a 0.83; P < 0.001). En recursos limitados con pago parcial, los inhibidores de PARP están disponibles bajo cobertura compartida.',
    guidelineRef: 'NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.4',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    molecularSubtypes: ['luminal_b_her2neg'],
    trialAcronym: 'OlympiA',
    trialDoi: '10.1056/nejmoa2105215',
    options: [
      {
        letter: 'A',
        body: 'Olaparib oral (300 mg cada 12 horas durante 1 año) en combinación con supresión de la función ovárica y terapia endocrina adyuvante.',
        hint: null,
        is_correct: true,
        explanation: 'En pacientes con cáncer de mama temprano RH+/HER2− portadoras de mutación germinal en BRCA1/2 y enfermedad residual post-neoadyuvancia con puntaje CPS+EG ≥ 3, el ensayo OlympiA demostró que 1 año de olaparib adyuvante mejora significativamente la supervivencia libre de enfermedad invasiva a 3 años (85.9% vs 77.1%; HR 0.58; IC 99.5%: 0.41 a 0.82; P < 0.001) y la supervivencia libre de enfermedad a distancia (87.5% vs 80.4%; HR 0.57; IC 99.5%: 0.39 a 0.83; P < 0.001). En recursos limitados con pago parcial, olaparib está disponible bajo esquemas de copago.'
      },
      {
        letter: 'B',
        body: 'Capecitabina oral en monoterapia durante 6 a 8 ciclos (días 1 a 14 cada 21 días) seguida de terapia endocrina.',
        hint: null,
        is_correct: false,
        explanation: 'En portadoras de mutación germinal patogénica en BRCA1/2 con enfermedad residual post-neoadyuvancia de alto riesgo (CPS+EG ≥ 3), el inhibidor de PARP olaparib es el tratamiento prioritario con beneficio específico demostrado en OlympiA frente a capecitabina, cuyo beneficio en CREATE-X se evidenció en triple negativo residual.'
      },
      {
        letter: 'C',
        body: 'Supresión ovárica con agonista de GnRH combinada con tamoxifeno en monoterapia omitiendo inhibidores de PARP.',
        hint: null,
        is_correct: false,
        explanation: 'Omitir olaparib priva a una paciente de 39 años con residuo de alto riesgo (CPS+EG de 3) y mutación gBRCA1 de una reducción sustancial de recurrencia invasiva demostrada en OlympiA.'
      },
      {
        letter: 'D',
        body: 'Trastuzumab emtansina (T-DM1) intravenoso durante 14 ciclos.',
        hint: null,
        is_correct: false,
        explanation: 'Trastuzumab emtansina está indicado exclusivamente en tumores HER2-positivos con enfermedad residual invasiva post-neoadyuvancia según el ensayo KATHERINE, no en tumores HER2-negativos.'
      },
      {
        letter: 'E',
        body: 'Pembrolizumab adyuvante durante 9 ciclos combinado con tamoxifeno.',
        hint: null,
        is_correct: false,
        explanation: 'La inmunoterapia adyuvante post-neoadyuvancia está indicada en cáncer triple negativo según KEYNOTE-522, no en tumores luminales RH-positivos.'
      }
    ]
  },
  {
    previousId: '11205aea-c410-4852-93bd-09d2bfbbe20d',
    scenarioSlug: 'rh-her2neg-temprano',
    title: 'Hormonoterapia adyuvante en premenopáusica con carcinoma mamario luminal A pT2 pN0 en recursos limitados',
    vignette: 'Mujer de 46 años, premenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 90%, HER2 1+ por IHC, Ki-67 10%, grado histológico 1). Se le realiza cirugía conservadora de mama con biopsia de ganglio centinela, confirmando estadio patológico pT2 pN0 (tumor de 2.4 cm, 0 de 3 ganglios centinela afectados). No recibió quimioterapia debido al perfil Luminal A de bajo riesgo clínico-patológico. Contexto: Recursos limitados.',
    vignetteData: [
      { label: 'Edad', value: '46 años' },
      { label: 'Estado menopáusico', value: 'Premenopáusica' },
      { label: 'Estadio patológico', value: 'pT2 pN0' },
      { label: 'Biomarcadores', value: 'RE 95%, RP 90%, HER2 1+, Ki-67 10%, grado 1' },
      { label: 'Subtipo molecular', value: 'Luminal A' },
      { label: 'Contexto de recursos', value: 'Recursos limitados' }
    ],
    stem: '¿Cuál es el tratamiento adyuvante sistémico estándar y disponible de elección para esta paciente?',
    rationale: 'En mujeres premenopáusicas con cáncer de mama temprano RH+/HER2− (RE 95%, RP 90%, Ki-67 10%, grado histológico 1) de bajo riesgo clínico-patológico con ganglios axilares negativos (pN0), el tratamiento hormonal de elección es tamoxifeno 20 mg/día por 5 a 10 años. En el ensayo clínico SOFT, las pacientes premenopáusicas que no requirieron quimioterapia presentaron un pronóstico favorable a 8 años con tamoxifeno en monoterapia, por lo que la adición de supresión de la función ovárica no aporta un beneficio clínico relevante que justifique su toxicidad en este subgrupo de bajo riesgo. En el entorno de recursos limitados, tamoxifeno es el agente oncológico esencial plenamente disponible.',
    guidelineRef: 'NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.1',
    tier: 3,
    difficulty: 1,
    competency: 'treatment_selection',
    molecularSubtypes: ['luminal_a'],
    trialAcronym: 'SOFT',
    trialDoi: '10.1056/nejmoa1803164',
    options: [
      {
        letter: 'A',
        body: 'Tamoxifeno oral 20 mg/día durante 5 a 10 años.',
        hint: null,
        is_correct: true,
        explanation: 'Es el estándar de adyuvancia endocrina en premenopáusicas con tumores Luminal A pT2 pN0, altamente eficaz y plenamente disponible en recursos limitados.'
      },
      {
        letter: 'B',
        body: 'Anastrozol oral 1 mg/día en monoterapia durante 5 años.',
        hint: null,
        is_correct: false,
        explanation: 'Los inhibidores de aromatasa en monoterapia están contraindicados en mujeres premenopáusicas con función ovárica conservada debido a que inducen hiperestimulación ovárica.'
      },
      {
        letter: 'C',
        body: 'Quimioterapia adyuvante con esquema de antraciclinas y taxanos seguida de tamoxifeno.',
        hint: null,
        is_correct: false,
        explanation: 'En tumores pN0 con perfil biológico clásico Luminal A (grado 1, Ki-67 10%), la quimioterapia citotóxica no aporta beneficio significativo frente al tratamiento endocrino solo.'
      },
      {
        letter: 'D',
        body: 'Inhibidor de aromatasa combinado con abemaciclib oral durante 2 años.',
        hint: null,
        is_correct: false,
        explanation: 'Abemaciclib está indicado en pacientes de alto riesgo con compromiso ganglionar según monarchE, y no está disponible en recursos limitados.'
      },
      {
        letter: 'E',
        body: 'Terapia endocrina combinada con tamoxifeno más anastrozol de forma simultánea.',
        hint: null,
        is_correct: false,
        explanation: 'La combinación simultánea de tamoxifeno e inhibidores de aromatasa no aporta beneficio adicional y demostró mayor toxicidad en el ensayo ATAC.'
      }
    ]
  },
  {
    previousId: '601de8f9-5f07-4ea9-84a9-8b319554e99d',
    scenarioSlug: 'her2-metastasico',
    title: 'Manejo de progresión intra y extracraneal en cáncer de mama HER2+ en recursos limitados con pago parcial',
    vignette: 'Mujer de 53 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), que presenta progresión tumoral simultánea documentada a nivel intracraneal (la resonancia magnética cerebral revela tres metástasis encefálicas intraparenquimatosas, la mayor de 1.4 cm) y a nivel extracraneal (nuevas lesiones hepáticas y pulmonares en tomografía de estadificación) tras 10 meses de tratamiento de primera línea con trastuzumab más taxano. Mantiene ECOG 1. Contexto: Recursos limitados con pago parcial.',
    vignetteData: [
      { label: 'Edad', value: '53 años' },
      { label: 'Biomarcadores', value: 'HER2+ (IHC 3+), RE 0%, RP 0%' },
      { label: 'Subtipo molecular', value: 'HER2-enriquecido' },
      { label: 'Línea previa', value: 'Trastuzumab + taxano (10 meses)' },
      { label: 'Patrón de progresión', value: 'Simultánea: intracraneal (3 lesiones, mayor 1.4 cm) y extracraneal (hígado, pulmón)' },
      { label: 'Estado funcional', value: 'ECOG 1' },
      { label: 'Contexto de recursos', value: 'Recursos limitados con pago parcial' }
    ],
    stem: '¿Cuál es la estrategia terapéutica integral más apropiada y disponible en este entorno asistencial?',
    rationale: 'En pacientes con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%) que presentan progresión simultánea intracraneal y extracraneal tras primera línea con trastuzumab y taxano, la estrategia óptima requiere control local y sistémico. El tratamiento local ablativo de elección para metástasis cerebrales oligometastásicas (la mayor de 1.4 cm) es la radiocirugía estereotáctica (SRS), que maximiza el control local preservando la función neurocognitiva frente a la radioterapia holocraneal. Paralelamente, la progresión extracraneal exige una nueva línea sistémica: en recursos limitados con pago parcial, el régimen disponible con penetración en el sistema nervioso central y eficacia antitumoral documentada es lapatinib oral más capecitabina. Aunque en acceso completo el régimen con tucatinib evaluado en HER2CLIMB demostró una supervivencia libre de progresión al año de 24.9% vs 0% (HR 0.48; IC 95%: 0.34 a 0.69; P < 0.001) en pacientes con metástasis cerebrales, tucatinib no se encuentra disponible en recursos limitados con pago parcial.',
    guidelineRef: 'ESMO Metastatic Breast Cancer 2024: Sec 3.4 / NCCN Breast Cancer v4.2026: BINV-18',
    tier: 2,
    difficulty: 3,
    competency: 'treatment_selection',
    molecularSubtypes: ['her2_enriquecido'],
    trialAcronym: 'HER2CLIMB',
    trialDoi: '10.1056/nejmoa1914609',
    options: [
      {
        letter: 'A',
        body: 'Tratamiento ablativo local con radiocirugía estereotáctica (SRS) de las metástasis cerebrales, combinado con terapia sistémica anti-HER2 con lapatinib más capecitabina.',
        hint: null,
        is_correct: true,
        explanation: 'SRS proporciona excelente control local con menor toxicidad neurocognitiva que la radioterapia holocraneal en metástasis cerebrales oligometastásicas, y lapatinib más capecitabina ofrece actividad sistémica e intracraneal disponible en recursos limitados con pago parcial.'
      },
      {
        letter: 'B',
        body: 'Tucatinib oral más trastuzumab y capecitabina difiriendo cualquier tratamiento de radioterapia local.',
        hint: null,
        is_correct: false,
        explanation: 'En el ensayo HER2CLIMB, tucatinib demostró beneficio intracraneal (supervivencia libre de progresión al año de 24.9% vs 0%; HR 0.48; IC 95%: 0.34 a 0.69; P < 0.001), pero está restringido exclusivamente a acceso completo y no está disponible en este centro asistencial.'
      },
      {
        letter: 'C',
        body: 'Radioterapia holocraneal de cerebro total exclusiva suspendiendo de forma definitiva el tratamiento anti-HER2.',
        hint: null,
        is_correct: false,
        explanation: 'La radioterapia holocraneal asocia deterioro cognitivo innecesario en oligometástasis y suspender la terapia anti-HER2 ante progresión extracraneal activa empeora el pronóstico.'
      },
      {
        letter: 'D',
        body: 'Trastuzumab deruxtecan (T-DXd) en monoterapia sin radioterapia local.',
        hint: null,
        is_correct: false,
        explanation: 'Trastuzumab deruxtecan es un anticuerpo conjugado de alto costo restringido exclusivamente al entorno de acceso completo según la matriz de recursos de OncoTrainer.'
      },
      {
        letter: 'E',
        body: 'Quimioterapia sistémica con cisplatino más etopósido sin terapia anti-HER2 ni radioterapia dirigida.',
        hint: null,
        is_correct: false,
        explanation: 'Carece de bloqueo biológico anti-HER2 dirigido frente a la diana tumoral y resulta francamente inferior en control intracraneal y supervivencia.'
      }
    ]
  }
];

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  console.log('=== REDACCIÓN Y VERIFICACIÓN DE LAS 3 PIEZAS REGENERADAS ===\n');

  for (const item of itemsToRegen) {
    console.log(`\n--- Procesando regeneración para ID anterior: ${item.previousId} (${item.scenarioSlug}) ---`);

    // 1. Obtener la fila anterior
    const { data: oldQ, error: fetchErr } = await supabase
      .from('questions')
      .select('*')
      .eq('id', item.previousId)
      .single();

    if (fetchErr || !oldQ) {
      console.error(`Error obteniendo pregunta anterior ${item.previousId}:`, fetchErr);
      continue;
    }

    // 2. Obtener trial_id correspondiente
    const { data: trialRow, error: trialErr } = await supabase
      .from('trials')
      .select('id, acronym, doi')
      .eq('doi', item.trialDoi)
      .maybeSingle();

    if (trialErr || !trialRow) {
      console.error(`Error buscando trial para DOI ${item.trialDoi}:`, trialErr);
      continue;
    }

    // 3. Insertar la nueva versión en 'draft_ai'
    const newVersion = (oldQ.version || 1) + 1;
    const { data: insertedQ, error: insertErr } = await supabase
      .from('questions')
      .insert({
        kind: oldQ.kind,
        scenario_id: oldQ.scenario_id,
        chapter_id: oldQ.chapter_id,
        tier: item.tier,
        competency: item.competency,
        difficulty: item.difficulty,
        title: item.title,
        vignette: item.vignette,
        vignette_data: item.vignetteData,
        stem: item.stem,
        rationale: item.rationale,
        guideline_ref: item.guidelineRef,
        molecular_subtypes: item.molecularSubtypes,
        status: 'draft_ai',
        version: newVersion,
        origin: 'ai',
        generation_job_id: oldQ.generation_job_id
      })
      .select('id')
      .single();

    if (insertErr || !insertedQ) {
      console.error(`Error insertando nueva pregunta:`, insertErr);
      continue;
    }

    console.log(`✓ Nueva pregunta creada: ${insertedQ.id} (v${newVersion})`);

    // 4. Insertar question_trials
    const { error: qtErr } = await supabase.from('question_trials').insert({
      question_id: insertedQ.id,
      trial_id: trialRow.id
    });
    if (qtErr) console.error('Error insertando question_trials:', qtErr);

    // 5. Insertar question_options
    const optionsToInsert = item.options.map(opt => ({
      question_id: insertedQ.id,
      letter: opt.letter,
      body: opt.body,
      hint: opt.hint || null,
      is_correct: opt.is_correct,
      explanation: opt.explanation
    }));

    const { error: optErr } = await supabase.from('question_options').insert(optionsToInsert);
    if (optErr) console.error('Error insertando question_options:', optErr);

    // 6. Marcar la versión previa como 'superseded' y registrar review_events
    const replaceNote = `Sustituida por regeneración manual del agente (${insertedQ.id}): corrección solicitada por el coordinador.`;
    await supabase
      .from('questions')
      .update({
        status: 'superseded',
        review_note: replaceNote
      })
      .eq('id', oldQ.id);

    await supabase.from('review_events').insert({
      entity_type: 'questions',
      entity_id: oldQ.id,
      version: oldQ.version,
      from_status: oldQ.status,
      to_status: 'superseded',
      note: replaceNote
    });

    console.log(`✓ Versión previa ${oldQ.id} marcada como 'superseded'.`);

    // 7. Ejecutar verifyDraftAi para la nueva entidad
    console.log(`Ejecutando verifyDraftAi para ${insertedQ.id}...`);
    const verifyReport = await verifyDraftAi({
      entityId: insertedQ.id,
      maxRegenAttempts: 0
    });

    console.log(`Resultado de verify: autoVerified=${verifyReport.autoVerified}, changesRequested=${verifyReport.changesRequested}`);
    if (verifyReport.results.length > 0) {
      const res = verifyReport.results[0];
      console.log(`Estado resultante: ${res.status}`);
      if (res.checks && res.checks.length > 0) {
        const failures = res.checks.filter(c => !c.passed);
        if (failures.length > 0) {
          console.warn('Checks fallidos:', failures);
        } else {
          console.log(`✓ Todos los ${res.checks.length} checks pasaron exitosamente.`);
        }
      }
    }
  }

  console.log('\n=== REGENERACIÓN Y VERIFICACIÓN COMPLETADAS ===');
}

main().catch(console.error);
