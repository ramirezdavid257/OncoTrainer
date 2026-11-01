import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity.js';
import { verifyStatisticsInAbstract } from '../pipeline/src/verify/utils/numbersExtractor.js';
import fs from 'node:fs';
import path from 'node:path';

interface ChangeLog {
  entityType: string;
  id: string;
  shortId: string;
  field: string;
  before: string;
  after: string;
  doi?: string;
  literalQuote?: string;
  status: 'applied' | 'skipped' | 'error';
}

const changeLogs: ChangeLog[] = [];

function loadCachedAbstract(doi: string): string | null {
  if (!doi) return null;
  const safeDoi = doi.replace(/[\/\\:]/g, '_');
  const cachePath = path.resolve(process.cwd(), 'pipeline/.cache/pubmed', `${safeDoi}.json`);
  if (fs.existsSync(cachePath)) {
    try {
      const data = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
      return data.abstract || null;
    } catch {
      return null;
    }
  }
  return null;
}

async function main() {
  const sb = createPipelineSupabaseClient();
  console.log('=== INICIANDO APLICACIÓN DE AUDITORÍA DE CIFRAS ===');

  // Helper para actualizar ensayo
  async function updateTrial(
    shortId: string,
    updates: {
      key_results?: string;
      hr?: number | null;
      ci_low?: number | null;
      ci_high?: number | null;
      ci_level?: number | null;
      p_value?: string | null;
      citation?: string;
    },
    literalQuote?: string
  ) {
    const { data: rows } = await sb
      .from('trials')
      .select('*')
      .gte('id', `${shortId}-0000-0000-0000-000000000000`)
      .lte('id', `${shortId}-ffff-ffff-ffff-ffffffffffff`);
    if (!rows || rows.length === 0) {
      console.warn(`[TRIAL NOT FOUND] shortId: ${shortId}`);
      return;
    }
    const trial = rows[0];
    const beforeText = `key_results: "${trial.key_results}" | hr: ${trial.hr} | ci: [${trial.ci_low}, ${trial.ci_high}] (${trial.ci_level}%) | p: ${trial.p_value}`;

    const { error } = await sb.from('trials').update(updates).eq('id', trial.id);
    if (error) {
      console.error(`[ERROR updating trial ${shortId}]:`, error);
      return;
    }

    const afterText = `key_results: "${updates.key_results ?? trial.key_results}" | hr: ${updates.hr ?? trial.hr} | ci: [${updates.ci_low ?? trial.ci_low}, ${updates.ci_high ?? trial.ci_high}] (${updates.ci_level ?? trial.ci_level}%) | p: ${updates.p_value ?? trial.p_value}`;

    changeLogs.push({
      entityType: 'trial',
      id: trial.id,
      shortId,
      field: 'key_results, hr, ci, p_value',
      before: beforeText,
      after: afterText,
      doi: trial.doi,
      literalQuote,
      status: 'applied'
    });
    console.log(`[TRIAL UPDATED] ${trial.acronym} (${shortId})`);
  }

  // Helper para actualizar pregunta (rationale y/o explanation de opciones)
  async function updateQuestion(
    shortId: string,
    optionsUpdate?: {
      rationale?: string;
      options?: { letter: string; explanation: string }[];
    },
    literalQuote?: string
  ) {
    const { data: rows } = await sb
      .from('questions')
      .select('*, question_options(*)')
      .gte('id', `${shortId}-0000-0000-0000-000000000000`)
      .lte('id', `${shortId}-ffff-ffff-ffff-ffffffffffff`);
    if (!rows || rows.length === 0) {
      console.warn(`[QUESTION NOT FOUND] shortId: ${shortId}`);
      return;
    }
    const q = rows[0];

    if (optionsUpdate?.rationale) {
      const before = q.rationale;
      const after = optionsUpdate.rationale;
      await sb.from('questions').update({ rationale: after }).eq('id', q.id);
      changeLogs.push({
        entityType: 'question',
        id: q.id,
        shortId,
        field: 'rationale',
        before,
        after,
        literalQuote,
        status: 'applied'
      });
      console.log(`[QUESTION RATIONALE UPDATED] (${shortId})`);
    }

    if (optionsUpdate?.options) {
      for (const opt of optionsUpdate.options) {
        const existing = q.question_options?.find((o: any) => o.letter === opt.letter);
        if (existing) {
          const before = existing.explanation;
          const after = opt.explanation;
          await sb.from('question_options').update({ explanation: after }).eq('id', existing.id);
          changeLogs.push({
            entityType: 'question_option',
            id: existing.id,
            shortId,
            field: `option_${opt.letter}_explanation`,
            before,
            after,
            literalQuote,
            status: 'applied'
          });
          console.log(`[OPTION ${opt.letter} UPDATED] (${shortId})`);
        }
      }
    }
  }

  // Helper para actualizar flashcard
  async function updateFlashcard(
    shortId: string,
    back: string,
    literalQuote?: string
  ) {
    const { data: rows } = await sb
      .from('flashcards')
      .select('*')
      .gte('id', `${shortId}-0000-0000-0000-000000000000`)
      .lte('id', `${shortId}-ffff-ffff-ffff-ffffffffffff`);
    if (!rows || rows.length === 0) {
      console.warn(`[FLASHCARD NOT FOUND] shortId: ${shortId}`);
      return;
    }
    const fc = rows[0];
    const before = fc.back;
    await sb.from('flashcards').update({ back }).eq('id', fc.id);
    changeLogs.push({
      entityType: 'flashcard',
      id: fc.id,
      shortId,
      field: 'back',
      before,
      after: back,
      literalQuote,
      status: 'applied'
    });
    console.log(`[FLASHCARD UPDATED] (${shortId})`);
  }

  // Helper para actualizar route_chapter
  async function updateChapter(
    shortId: string,
    updates: { narrative?: string; paradigm_shift?: string },
    literalQuote?: string
  ) {
    const { data: rows } = await sb
      .from('route_chapters')
      .select('*')
      .gte('id', `${shortId}-0000-0000-0000-000000000000`)
      .lte('id', `${shortId}-ffff-ffff-ffff-ffffffffffff`);
    if (!rows || rows.length === 0) {
      console.warn(`[CHAPTER NOT FOUND] shortId: ${shortId}`);
      return;
    }
    const ch = rows[0];
    if (updates.narrative) {
      await sb.from('route_chapters').update({ narrative: updates.narrative }).eq('id', ch.id);
      changeLogs.push({
        entityType: 'route_chapter',
        id: ch.id,
        shortId,
        field: 'narrative',
        before: ch.narrative,
        after: updates.narrative,
        literalQuote,
        status: 'applied'
      });
      console.log(`[CHAPTER NARRATIVE UPDATED] (${shortId})`);
    }
    if (updates.paradigm_shift) {
      await sb.from('route_chapters').update({ paradigm_shift: updates.paradigm_shift }).eq('id', ch.id);
      changeLogs.push({
        entityType: 'route_chapter',
        id: ch.id,
        shortId,
        field: 'paradigm_shift',
        before: ch.paradigm_shift,
        after: updates.paradigm_shift,
        literalQuote,
        status: 'applied'
      });
      console.log(`[CHAPTER PARADIGM UPDATED] (${shortId})`);
    }
  }

  // --- 1. OlympiA 1ef24630 y caso a5b7a7c8 ---
  await updateTrial(
    '1ef24630',
    {
      ci_level: 99,
      ci_low: 0.44,
      ci_high: 1.05,
      p_value: '0.02',
      key_results:
        'A 3 años, la supervivencia libre de enfermedad invasiva (iDFS) fue 85.9 % con olaparib vs 77.1 % con placebo (HR 0.58; IC 99.5 % 0.41–0.82; p < 0.001). Supervivencia libre de enfermedad a distancia (DDFS): 87.5 % vs 80.4 % (HR 0.57; IC 99.5 % 0.39–0.83; p < 0.001). Supervivencia global (SG): HR 0.68 (IC 99 % 0.44–1.05; p = 0.02), no significativa en el análisis interino.'
    },
    'overall survival was 87.5% and 80.4%, respectively (hazard ratio, 0.57; 99.5% CI, 0.39 to 0.83; P<0.001). Olaparib was associated with fewer deaths than placebo (hazard ratio, 0.68; 99% CI, 0.44 to 1.05; P=0.02)'
  );

  await updateQuestion(
    'a5b7a7c8',
    {
      rationale:
        'En pacientes con cáncer de mama temprano de alto riesgo y mutación patogénica en BRCA1/2, el ensayo OlympiA demostró que olaparib adyuvante por 1 año mejora la supervivencia libre de enfermedad invasiva a 3 años (85.9 % vs 77.1 %; HR 0.58; IC 99.5 % 0.41–0.82; p < 0.001) y la supervivencia libre de enfermedad a distancia (87.5 % vs 80.4 %; HR 0.57; IC 99.5 % 0.39–0.83; p < 0.001). En el análisis interino, la SG mostró HR 0.68 (IC 99 % 0.44–1.05; p = 0.02), no significativa en dicho análisis.'
    },
    'hazard ratio, 0.68; 99% CI, 0.44 to 1.05; P=0.02'
  );

  // --- 2. TROPiCS-02 3e7c5531 y caso cae31eeb ---
  await updateTrial(
    '3e7c5531',
    {
      key_results:
        'Supervivencia libre de progresión (PFS): 5.5 meses con sacituzumab govitecán vs 4.0 meses con quimioterapia (HR 0.66; IC 95 % 0.53–0.83; p = 0.0003). Supervivencia global (SG) en análisis interino inmadura (HR 0.84; p = 0.14). Tasa de respuesta objetiva (ORR): 21 % vs 14 %.'
    },
    'Median PFS was 5.5 months (95% CI, 4.2 to 7.0) with SG versus 4.0 months (95% CI, 3.1 to 4.4) with TPC (hazard ratio, 0.66; 95% CI, 0.53 to 0.83; P = .0003).'
  );

  await updateQuestion(
    'cae31eeb',
    {
      rationale:
        'En pacientes con cáncer de mama metastásico RH+/HER2- pretratadas con terapia endocrina, inhibidores CDK4/6 y quimioterapia, sacituzumab govitecán demostró en TROPiCS-02 una mejoría estadísticamente significativa en supervivencia libre de progresión frente a la quimioterapia a elección del investigador (mediana 5.5 vs 4.0 meses; HR 0.66; IC 95 % 0.53–0.83; p = 0.0003). En este escenario, la evaluación de ADC dirigidos como sacituzumab govitecán ofrece beneficio clínico comprobado.'
    },
    'Median PFS was 5.5 months ... versus 4.0 months ... hazard ratio, 0.66; 95% CI, 0.53 to 0.83; P = .0003'
  );

  // --- 3. MONARCH 2 e51919fa ---
  await updateTrial(
    'e51919fa',
    {
      key_results:
        'Mediana de supervivencia libre de progresión (PFS): 16.4 meses con abemaciclib más fulvestrant vs 9.3 meses con placebo más fulvestrant (HR 0.553; IC 95 % 0.449–0.681; p < 0.001). Tasa de respuesta objetiva (ORR) en enfermedad medible: 48.1 % vs 21.3 %.'
    },
    'Abemaciclib plus fulvestrant significantly prolonged PFS ... (median, 16.4 v 9.3 months; hazard ratio, 0.553; 95% CI, 0.449 to 0.681; P < .001). In patients with measurable disease, an objective response rate of 48.1% ... was achieved'
  );

  // --- 4. EMERALD f5aee1f6 y caso 847a41c0 ---
  await updateTrial(
    'f5aee1f6',
    {
      key_results:
        'PFS prolongada con elacestrant frente al estándar endocrino en todos los pacientes (HR 0.70; IC 95 % 0.55–0.88; p = 0.002) y en pacientes con mutaciones detectables en ESR1 (HR 0.55; IC 95 % 0.39–0.77; p = 0.0005).'
    },
    'PFS was prolonged with elacestrant versus standard of care in all patients (hazard ratio = 0.70; 95% CI, 0.55 to 0.88; P = .002) and patients with ESR1-mutated tumors (hazard ratio = 0.55; 95% CI, 0.39 to 0.77; P = .0005)'
  );

  await updateQuestion(
    '847a41c0',
    {
      rationale:
        'En pacientes con cáncer de mama metastásico RH+/HER2- con progresión a CDK4/6 y presencia de mutación en ESR1, elacestrant demostró en EMERALD una reducción del riesgo de progresión del 45 % frente a la terapia endocrina estándar (HR 0.55; IC 95 % 0.39–0.77; p = 0.0005; en la cohorte global HR 0.70; IC 95 % 0.55–0.88; p = 0.002).'
    },
    'patients with ESR1-mutated tumors (hazard ratio = 0.55; 95% CI, 0.39 to 0.77; P = .0005)'
  );

  // --- 5. FALCON e4e8c5fb ---
  await updateTrial(
    'e4e8c5fb',
    {
      key_results:
        'Mediana de supervivencia libre de progresión (PFS): 16.6 meses (IC 95 % 13.83–20.99) con fulvestrant vs 13.8 meses (IC 95 % 11.99–16.59) con anastrozol (HR 0.797; IC 95 % 0.637–0.999; p = 0.0486).'
    },
    'Median progression-free survival was 16·6 months (95% CI 13·83-20·99) in the fulvestrant group versus 13·8 months (11·99-16·59) in the anastrozole group (hazard ratio 0·797, 95% CI 0·637-0·999, p=0·0486).'
  );

  // --- 6. GBG 26 f79c8224 y caso c53b0c10 ---
  await updateTrial(
    'f79c8224',
    {
      ci_high: 0.97,
      p_value: '0.0338',
      key_results:
        'Tiempo hasta la progresión (TTP): 8.2 meses con capecitabina más trastuzumab vs 5.6 meses con capecitabina sola (HR 0.69; IC 95 % 0.48–0.97; p = 0.0338). Tasa de respuesta objetiva (ORR): 48.1 % vs 27.0 % (OR 2.50; p = 0.0115). Supervivencia global (SG): 25.5 vs 20.4 meses (HR 0.94; p = 0.257).'
    },
    'Median TTP was 8.2 months ... vs 5.6 months ... (HR 0.69; 95% CI, 0.48-0.97; P = .0338). Overall response rate was 48.1% ... vs 27.0% ... (odds ratio, 2.50; P = .0115). Overall survival was 25.5 months ... vs 20.4 months ... (HR 0.94; P = .257).'
  );

  await updateQuestion(
    'c53b0c10',
    {
      rationale:
        'En pacientes con cáncer de mama HER2 positivo metastásico con progresión a trastuzumab en primera línea, continuar la supresión de la vía HER2 combinando trastuzumab con capecitabina demostró en el ensayo GBG 26 una mejoría significativa en el tiempo hasta la progresión (8.2 vs 5.6 meses; HR 0.69; IC 95 % 0.48–0.97; p = 0.0338) y en la tasa de respuesta objetiva (48.1 % vs 27.0 %; OR 2.50; p = 0.0115).'
    },
    'HR 0.69; 95% CI, 0.48-0.97; P = .0338'
  );

  // --- 7. MINDACT 994015db ---
  await updateTrial(
    '994015db',
    {
      key_results:
        'En pacientes con alto riesgo clínico y bajo riesgo genómico (MammaPrint de 70 genes) que no recibieron quimioterapia, la tasa de supervivencia sin metástasis a distancia a 5 años fue 94.7 % (IC 95 % 92.5–96.2). Un total de 1550 pacientes (23.2 %) presentaron discordancia clínico-genómica, permitiendo evitar quimioterapia en aproximadamente el 46 % de los casos con alto riesgo clínico.'
    },
    '5-year survival rate without distant metastasis was 94.7% (95% confidence interval, 92.5 to 96.2) among patients with high clinical risk and low genomic risk who did not receive chemotherapy. ... approximately 46% of women with breast cancer who are at high clinical risk might not require chemotherapy.'
  );

  // --- 8. monarchE 539f64e6 ---
  await updateTrial(
    '539f64e6',
    {
      key_results:
        'A 2 años, la supervivencia libre de enfermedad invasiva (iDFS) fue 92.2 % con abemaciclib más terapia endocrina vs 88.7 % con terapia endocrina sola (HR 0.75; IC 95 % 0.60–0.93; p = 0.01).'
    },
    'Abemaciclib plus ET demonstrated a statistically significant improvement in IDFS (hazard ratio, 0.75; 95% CI, 0.60 to 0.93; P = .01). The 2-year IDFS rate was 92.2% on the abemaciclib arm versus 88.7% on the ET arm.'
  );

  // --- 9. SOFT e1ec6ee8 ---
  await updateTrial(
    'e1ec6ee8',
    {
      key_results:
        'A 8 años, la supervivencia libre de enfermedad fue 78.9 % con tamoxifeno solo, 83.2 % con tamoxifeno más supresión ovárica y 85.9 % con exemestano más supresión ovárica (p = 0.009 para tamoxifeno vs tamoxifeno+SO). Supervivencia global a 8 años: 91.5 % vs 93.3 % vs 92.1 % (p = 0.01).'
    },
    '8-year disease-free survival rate was 78.9% in the tamoxifeno-alone group, 83.2% in the tamoxifeno-plus-ovarian-suppression group, and 85.9% in the exemestane-plus-ovarian-suppression group (P=0.009 ...). The 8-year overall survival rate was 91.5%, 93.3%, and 92.1%, respectively (P=0.01)'
  );

  // --- 10. KEYNOTE-355 (OS) 457f00c5 y caso 423d4882 ---
  await updateTrial(
    '457f00c5',
    {
      p_value: '0.0185',
      key_results:
        'En pacientes con CPS ≥ 10, la mediana de supervivencia global (SG) fue 23.0 meses con pembrolizumab-quimioterapia vs 16.1 meses con placebo-quimioterapia (HR 0.73; IC 95 % 0.55–0.95; p bilateral = 0.0185, umbral de significación 0.0113).'
    },
    'In the CPS of 10 or more group, median overall survival was 23·0 months ... versus 16·1 months ... (HR 0·73, 95% CI 0·55-0·95, one-sided p=0·0093 [two-sided p=0·0185]).'
  );

  await updateQuestion(
    '423d4882',
    {
      rationale:
        'En cáncer de mama triple negativo avanzado/metastásico con expresión de PD-L1 evaluada por CPS ≥ 10, la adición de pembrolizumab a la quimioterapia demostró en el ensayo KEYNOTE-355 una prolongación estadísticamente significativa de la supervivencia global frente a la quimioterapia sola (mediana 23.0 vs 16.1 meses; HR 0.73; IC 95 % 0.55–0.95; p bilateral = 0.0185).'
    },
    'HR 0·73, 95% CI 0·55-0·95, two-sided p=0·0185'
  );

  // --- 11. KEYNOTE-522 (OS) 41c9bb92 ---
  await updateTrial(
    '41c9bb92',
    {
      key_results:
        'A 60 meses, la supervivencia global (SG) estimada fue 86.6 % (IC 95 % 84.0–88.8) en el grupo de pembrolizumab frente a 81.7 % (IC 95 % 77.5–85.2) en el grupo de placebo (p = 0.002).'
    },
    'At 60 months, the estimated overall survival was 86.6% (95% CI, 84.0 to 88.8) in the pembrolizumab group and 81.7% (95% CI, 77.5 to 85.2) in the placebo group (P=0.002).'
  );

  // --- 12. EA1131 416ab87a ---
  await updateTrial(
    '416ab87a',
    {
      key_results:
        'A 3 años, la supervivencia libre de enfermedad invasiva (iDFS) fue 42 % (IC 95 % 30–53) con platino vs 49 % (IC 95 % 39–59) con capecitabina, concluyendo futilidad del platino frente a capecitabina en enfermedad residual postneoadyuvante de cáncer de mama triple negativo.'
    },
    '3-year iDFS was 42% (95% CI, 30% to 53%) with platinum versus 49% (95% CI, 39% to 59%) with capecitabine'
  );

  // --- 13. CALGB 40603 b0f9203c ---
  await updateTrial(
    'b0f9203c',
    {
      key_results:
        'La adición de carboplatino incrementó la tasa de respuesta patológica completa (pCR) en mama del 44 % al 60 % (p = 0.0018) y en mama/axila del 41 % al 54 % (p = 0.0029). La adición de bevacizumab incrementó la pCR en mama del 48 % al 59 % (p = 0.0089).'
    },
    'carboplatin significantly increased pCR breast (60% v 44%; P = .0018) and pCR breast/axilla (54% v 41%; P = .0029). ... Bevacizumab significantly increased pCR breast (59% v 48%; P = .0089)'
  );

  // --- 14. CLEOPATRA 3338e2c9 / f022ff75 ---
  await updateTrial(
    '3338e2c9',
    {
      key_results:
        'Mediana de supervivencia libre de progresión (PFS): 18.5 meses con pertuzumab más trastuzumab y docetaxel vs 12.4 meses con placebo más trastuzumab y docetaxel (HR 0.62; IC 95 % 0.51–0.75; p < 0.001).'
    },
    'median progression-free survival was 18.5 months in the pertuzumab group, as compared with 12.4 months in the control group (hazard ratio for progression or death, 0.62; 95% confidence interval, 0.51 to 0.75; P<0.001).'
  );

  // --- 15. PALOMA-3 aa81543b ---
  await updateTrial(
    'aa81543b',
    {
      key_results:
        'Mediana de supervivencia libre de progresión (PFS): 9.2 meses (IC 95 % 7.5–no estimable) con palbociclib más fulvestrant vs 3.8 meses (IC 95 % 3.5–5.5) con placebo más fulvestrant (HR 0.422; IC 95 % 0.318–0.560; p < 0.001).'
    },
    'median progression-free survival was 9.2 months (95% CI, 7.5 to not estimable) with palbociclib-fulvestrant and 3.8 months (95% CI, 3.5 to 5.5) with placebo-fulvestrant (hazard ratio, 0.422; 95% CI, 0.318 to 0.560; P<0.001).'
  );

  // --- 16. RIGHT Choice 8666e5ef, casos 642d333b, 17ebf7f2 ---
  await updateTrial(
    '8666e5ef',
    {
      key_results:
        'Mediana de supervivencia libre de progresión (PFS): 21.8 meses (IC 95 % 17.4–26.7) con ribociclib más terapia endocrina vs 12.8 meses (IC 95 % 10.1–18.4) con quimioterapia combinada (HR 0.61; IC 95 % 0.43–0.87; p = 0.003).'
    },
    'Median progression-free survival was 21·8 months (95% CI 17·4-26·7) with ribociclib plus endocrine therapy versus 12·8 months (10·1-18·4) with combination chemotherapy (hazard ratio 0·61 [95% CI 0·43-0·87]; p=0·003).'
  );

  await updateQuestion(
    '642d333b',
    {
      rationale:
        'En pacientes con cáncer de mama RH+/HER2- metastásico premenopáusicas con crisis visceral o alta carga sintomática, el ensayo aleatorizado RIGHT Choice demostró que ribociclib más terapia endocrina y supresión ovárica logra una mediana de supervivencia libre de progresión de 21.8 meses (IC 95 % 17.4–26.7) frente a 12.8 meses (IC 95 % 10.1–18.4) con quimioterapia de combinación (HR 0.61; IC 95 % 0.43–0.87; p = 0.003).'
    },
    'Median progression-free survival was 21·8 months ... versus 12·8 months ... HR 0·61 [95% CI 0·43-0·87]; p=0·003'
  );

  await updateQuestion(
    '17ebf7f2',
    {
      rationale:
        'Para pacientes con crisis visceral en cáncer de mama RH+/HER2-, los datos del ensayo fase II RIGHT Choice respaldan que la combinación de ribociclib más terapia endocrina y análogo GnRH ofrece una mediana de SLP de 21.8 vs 12.8 meses frente a quimioterapia combinada (HR 0.61; IC 95 % 0.43–0.87; p = 0.003), con un perfil de toxicidad favorable.'
    },
    'Median progression-free survival was 21·8 months ... versus 12·8 months ... HR 0·61; p=0·003'
  );

  // --- 17. BOLERO-2 54269986 ---
  await updateTrial(
    '54269986',
    {
      key_results:
        'Mediana de supervivencia libre de progresión (PFS) por revisión central independiente: 10.6 meses con everolimus más exemestano vs 4.1 meses con placebo más exemestano (HR 0.36; IC 95 % 0.27–0.47; p < 0.001); por evaluación local del investigador: 6.9 vs 2.8 meses (HR 0.43; IC 95 % 0.35–0.54; p < 0.001).'
    },
    'median progression-free survival was 6.9 months with everolimus plus exemestane versus 2.8 months with placebo plus exemestane (hazard ratio, 0.43; 95% CI, 0.35 to 0.54; P<0.001). According to central assessment, the median progression-free survival was 10.6 months and 4.1 months, respectively (hazard ratio, 0.36; 95% CI, 0.27 to 0.47; P<0.001).'
  );

  // --- 18. TNT 6fbc3f23 ---
  await updateTrial(
    '6fbc3f23',
    {
      key_results:
        'En la población no seleccionada, la tasa de respuesta objetiva (ORR) no mostró diferencias significativas entre carboplatino y docetaxel: 31.4 % vs 34.0 % (p = 0.66). En pacientes con mutación germinal en BRCA1/2, carboplatino duplicó la respuesta objetiva frente a docetaxel: 68 % vs 33 % (p = 0.01).'
    },
    'In the unselected population, carboplatin was not more active than docetaxel (objective response rate 31·4% ... vs 34·0% ...; p=0·66). Conversely, in patients with germline BRCA1/2 mutations, carboplatin had double the objective response rate of docetaxel (68·0% ... vs 33·3% ...; p=0·01)'
  );

  // --- 19. BrighTNess e8d86a88 ---
  await updateTrial(
    'e8d86a88',
    {
      key_results:
        'La tasa de respuesta patológica completa (pCR) en mama y axila fue 53 % (168 de 316 pacientes) con paclitaxel más carboplatino y veliparib frente a 31 % (49 de 158 pacientes) con paclitaxel solo (p < 0.0001).'
    },
    '168 (53%) of 316 patients ... in the paclitaxel, carboplatin, and veliparib group achieved a pathological complete response compared with 49 (31%) of 158 patients ... in the paclitaxel alone group (p<0·0001).'
  );

  // --- 20. EBCTCG dosis densas 4df36c83 ---
  await updateTrial(
    '4df36c83',
    {
      key_results:
        'La quimioterapia de dosis densa (administrada cada 2 semanas con soporte de G-CSF) redujo la tasa de recurrencia a 10 años al 28.0 % frente al 31.4 % con esquemas convencionales cada 3 semanas (RR 0.86; IC 95 % 0.82–0.89; p < 0.0001) y la mortalidad por cáncer de mama a 10 años al 18.9 % frente al 21.3 % (RR 0.87; IC 95 % 0.83–0.92; p < 0.0001).'
    },
    '10-year breast cancer recurrence was 28·0% ... for 2-weekly versus 31·4% ... for 3-weekly chemotherapy (RR 0·86, 95% CI 0·82-0·89; p<0·0001). 10-year breast cancer mortality was 18·9% ... for 2-weekly versus 21·3% ... for 3-weekly chemotherapy (RR 0·87, 95% CI 0·83-0·92; p<0·0001).'
  );

  // --- 22. Flashcards HERA 7df44643, 940267bf ---
  await updateFlashcard(
    '7df44643',
    'A 2 años de seguimiento, la supervivencia libre de enfermedad fue 85.8 % con trastuzumab frente a 77.4 % en el grupo observación (HR 0.54; IC 95 % 0.43–0.67; p < 0.0001), con 29 vs 37 muertes (HR 0.76; IC 95 % 0.47–1.23; p = 0.26).',
    'at 2 years, disease-free survival was 85.8% in the 1-year trastuzumab group and 77.4% in the observation group (hazard ratio, 0.54; 95% CI, 0.43 to 0.67; P<0.0001).'
  );

  await updateFlashcard(
    '940267bf',
    'El ensayo HERA a 2 años demostró un beneficio estadísticamente significativo en supervivencia libre de enfermedad (85.8 % vs 77.4 %; HR 0.54; IC 95 % 0.43–0.67; p < 0.0001), con reducción relativa del riesgo del 46 % con 1 año de trastuzumab adyuvante.',
    'at 2 years, disease-free survival was 85.8% in the 1-year trastuzumab group and 77.4% in the observation group (hazard ratio, 0.54; 95% CI, 0.43 to 0.67; P<0.0001).'
  );

  // --- 23. Flashcard APHINITY 488f8e50 ---
  await updateFlashcard(
    '488f8e50',
    'La adición de pertuzumab a quimioterapia y trastuzumab mejoró la supervivencia libre de enfermedad invasiva a 3 años (94.1 % vs 93.2 %; HR 0.81; IC 95 % 0.66–1.00; p = 0.045 en población global), concentrándose el mayor beneficio en la cohorte con ganglios positivos (HR 0.77; IC 95 % 0.62–0.96; p = 0.02).',
    'In the node-positive cohort, the 3-year rate ... was 92.0% ... versus 90.2% ... (hazard ratio, 0.77; 95% CI, 0.62 to 0.96; P=0.02)'
  );

  // --- 24. Flashcards PERSEPHONE 01dd29a7, 60130ac5 ---
  await updateFlashcard(
    '01dd29a7',
    'PERSEPHONE evaluó la no inferioridad de 6 meses vs 12 meses de trastuzumab adyuvante con un margen de no inferioridad del 3 % para DFS a 4 años. La DFS a 4 años fue 89.4 % con 6 meses vs 89.8 % con 12 meses (HR 1.07; IC 90 % 0.93–1.24; p = 0.011), confirmando no inferioridad.',
    'The primary endpoint was disease-free survival ... with a non-inferiority margin of 3% for 4-year disease-free survival. ... 4-year disease-free survival was 89·4% in the 6-month group and 89·8% in the 12-month group (hazard ratio 1·07 [90% CI 0·93-1·24], non-inferiority p=0·011)'
  );

  await updateFlashcard(
    '60130ac5',
    'En PERSEPHONE, 6 meses de trastuzumab demostraron no inferioridad respecto a 12 meses (margen de 3 % en DFS a 4 años: 89.4 % vs 89.8 %; HR 1.07; IC 90 % 0.93–1.24; p = 0.011), asociándose a menor toxicidad cardíaca severa (3 % vs 8 %; p < 0.0001).',
    'stopping early because of cardiotoxicity (61 [3%] of 1939 patients vs 146 [8%] of 1894 patients, p<0·0001)'
  );

  // --- 26. Caso ad14b6d4 ---
  await updateQuestion(
    'ad14b6d4',
    {
      rationale:
        'En pacientes con cáncer de mama HER2 low irresecable o metastásico pretratadas, el ensayo DESTINY-Breast04 demostró que trastuzumab deruxtecán ofrece una prolongación significativa de la supervivencia libre de progresión (mediana 9.9 vs 5.1 meses; HR 0.50; p < 0.001) y de la supervivencia global (mediana 23.4 vs 16.8 meses; HR 0.64; p = 0.001) en la cohorte global de pacientes.'
    },
    'In the overall population, median progression-free survival was 9.9 months ... versus 5.1 months ... (hazard ratio, 0.50; P<0.001), and overall survival was 23.4 months versus 16.8 months (hazard ratio, 0.64; P=0.001).'
  );

  console.log(`=== CORRECCIONES APLICADAS: ${changeLogs.length} ===`);

  // Guardar log de cambios para el reporte
  fs.writeFileSync('scripts/applied-cifras-audit-log.json', JSON.stringify(changeLogs, null, 2), 'utf8');
}

main().catch(console.error);
