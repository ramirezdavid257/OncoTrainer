import fs from 'node:fs';
import path from 'node:path';
import { generateContent } from './generator';
import { verifyDraftAi } from '../verify/verifier';
import { reshuffleScenarioQuestions } from '../utils/shuffleOptions';
import { exportReviewBatch } from '../review/exporter';
import { createPipelineSupabaseClient } from '../db/supabaseClient';
import { getRepoRoot } from '../prompts/promptLoader';
import { resolveDbScenarioSlug } from '../utils/scenarioSlug';

export interface ScenarioConfig {
  slug: string;
  canonical: string;
  name: string;
  focusNotes: string;
}

export const OLA2_SCENARIOS: ScenarioConfig[] = [
  {
    slug: 'her2-temprano',
    canonical: 'her2-temprano',
    name: 'HER2+ temprano: neoadyuvancia y adyuvancia',
    focusNotes: `
Prioriza las siguientes familias con cupo pendiente:
- F1 (Neoadyuvancia vs cirugía de entrada en cT1 N0 vs ≥cT2 o cN+; NeoSphere DOI: 10.1016/S1470-2045(11)70336-9).
- F2 (Esquema neoadyuvante: TCHP en Tier 1; TCH / AC-TH en Tier 2-3; cardiopatía/FEVI límite: TRYPHAENA DOI: 10.1093/annonc/mdt182, BCIRG-006 DOI: 10.1056/NEJMoa0910383).
- F5 (Residual de alto riesgo: T-DXd en Tier 1 DESTINY-Breast05 DOI: 10.1056/NEJMoa2514661; en Tier 2-3 sin ADCs -> completar trastuzumab. Contraste con residual de NO alto riesgo donde T-DM1 sigue siendo el estándar en Tier 1 KATHERINE DOI: 10.1056/NEJMoa1814017).
- F12 (RH+ concomitante de alto riesgo: neratinib extendido en Tier 1 ExteNET DOI: 10.1016/S1470-2045(15)00551-3; en Tier 2-3 hormonoterapia estándar).
- Subtipos: 50% her2_enriquecido y 50% luminal_b_her2pos.
`
  },
  {
    slug: 'rh-her2neg-temprano',
    canonical: 'rh-her2neg-temprano',
    name: 'RH+/HER2− temprano',
    focusNotes: `
Prioriza familias de la matriz ASCO v2026.1.0:
- F1 (Decisión QT riesgo genómico vs clínico: TAILORx DOI: 10.1056/NEJMoa1804710; RxPONDER DOI: 10.1056/NEJMoa2108873 en pre vs posmenopáusicas; MINDACT DOI: 10.1056/NEJMoa1602253 en Tier 3 sin plataformas).
- F2 (Premenopáusica: supresión ovárica con tamoxifeno o exemestano: SOFT/TEXT DOI: 10.1056/NEJMoa1404037, SOFT DOI: 10.1056/NEJMoa1803164).
- F5 (Abemaciclib adyuvante 2 años en ≥4 ganglios o 1-3 con alto riesgo: monarchE DOI: 10.1200/JCO.20.02514; disponible en Tier 1 y Tier 2; NO en Tier 3).
- F6 (Ribociclib adyuvante 3 años en T2 N0 de alto riesgo o estadio II: NATALEE DOI: 10.1056/NEJMoa2305488).
- F7 (gBRCA1/2 de alto riesgo: olaparib 1 año: OlympiA DOI: 10.1056/NEJMoa2105215; disponible en Tier 1 y Tier 2).
- F8 (Bifosfonato adyuvante en posmenopáusica: EBCTCG bifosfonatos DOI: 10.1016/S0140-6736(15)60908-4).
- F9 (Esquema TC sin antraciclinas por cardiopatía: USOR 9735 DOI: 10.1200/JCO.2008.18.4028).
- Subtipos: luminal_a y luminal_b_her2neg.
`
  },
  {
    slug: 'tn-temprano',
    canonical: 'tn-temprano',
    name: 'Triple negativo temprano',
    focusNotes: `
Prioriza familias de la matriz TN temprano:
- F1 (Neoadyuvancia con pembrolizumab KEYNOTE-522 en estadio II-III cT1c N1-2 o cT2-4 N0-2, independiente de PD-L1: DOI: 10.1056/NEJMoa1910549, 10.1056/NEJMoa2112651, 10.1056/NEJMoa2409932; Tier 1 y 2).
- F2 (Neoadyuvancia en Tier 3 sin pembro: antraciclina + taxano + carboplatino: BrighTNess DOI: 10.1016/S1470-2045(18)30111-6, CALGB 40603 DOI: 10.1200/JCO.2014.57.0572).
- F3 (Residual post-neoadyuvancia: capecitabina en Tier 3 CREATE-X DOI: 10.1056/NEJMoa1612645; platino adyuvante inferior y más tóxico EA1131 DOI: 10.1200/JCO.21.00976; olaparib si gBRCA OlympiA DOI: 10.1056/NEJMoa2105215; completar pembrolizumab en Tier 1-2).
- F4 (pCR post KEYNOTE-522: completar pembrolizumab adyuvante).
- F5 (Cirugía de entrada: pT1a pN0 observación; pT1b-c QT; dosis densas con G-CSF: EBCTCG dosis densas DOI: 10.1016/S0140-6736(18)33137-4).
- Subtipo: triple_negativo.
`
  },
  {
    slug: 'rh-her2neg-metastasico',
    canonical: 'rh-her2neg-metastasico',
    name: 'RH+/HER2− metastásico',
    focusNotes: `
Prioriza familias de la matriz RH metastásico:
- 1L: CDK4/6 + IA/fulvestrant (ribociclib MONALEESA-2 DOI: 10.1056/NEJMoa1609709, MONALEESA-3 DOI: 10.1056/NEJMoa1911149; abemaciclib MONARCH 3 DOI: 10.1200/JCO.2017.75.6155; palbociclib PALOMA-2 DOI: 10.1056/NEJMoa1607303) en Tier 1 y Tier 2. En Tier 3: hormonoterapia sola (FALCON DOI: 10.1016/S0140-6736(16)32389-3).
- 2L según biomarcadores: ESR1 mutado -> elacestrant EMERALD DOI: 10.1200/JCO.22.00338 o imlunestrant EMBER-3 DOI: 10.1056/NEJMoa2410858 en Tier 1; PIK3CA mutado -> alpelisib SOLAR-1 DOI: 10.1056/NEJMoa1813904 o inavolisib INAVO120 DOI: 10.1056/NEJMoa2404625 en Tier 1; AKT alterado -> capivasertib CAPItello-291 DOI: 10.1056/NEJMoa2214131 en Tier 1; gBRCA -> olaparib OlympiAD DOI: 10.1056/NEJMoa1706450 en Tier 1-2; everolimus + exemestano BOLERO-2 DOI: 10.1056/NEJMoa1109653.
- Líneas avanzadas / HER2-low: T-DXd DESTINY-Breast04 DOI: 10.1056/NEJMoa2203690 o DESTINY-Breast06 DOI: 10.1056/NEJMoa2407086 en Tier 1; Sacituzumab govitecan TROPiCS-02 DOI: 10.1200/JCO.22.01002 en Tier 1.
- Subtipos: luminal_a y luminal_b_her2neg.
`
  },
  {
    slug: 'her2-metastasico',
    canonical: 'her2-metastasico',
    name: 'HER2+ metastásico',
    focusNotes: `
Prioriza familias de la matriz HER2 metastásico:
- 1L: Doble bloqueo pertuzumab + trastuzumab + docetaxel (CLEOPATRA DOI: 10.1056/NEJMoa1113216, OS DOI: 10.1056/NEJMoa1413513) en Tier 1 y 2. En Tier 3 trastuzumab + taxano (Slamon 2001 DOI: 10.1056/NEJM200103153441101, HERNATA DOI: 10.1200/JCO.2010.30.8213).
- 2L: Trastuzumab deruxtecan (T-DXd) (DESTINY-Breast03 DOI: 10.1056/NEJMoa2115022, OS DOI: 10.1016/S0140-6736(22)02420-5) en Tier 1. En Tier 2 y 3: capecitabina + lapatinib DOI: 10.1056/NEJMoa064320 o trastuzumab + otra QT (GBG 26 DOI: 10.1200/JCO.2008.19.6618).
- Metástasis cerebrales: Tucatinib + trastuzumab + capecitabina (HER2CLIMB DOI: 10.1056/NEJMoa1914609) en Tier 1 y 2; T-DXd en SNC activo (DESTINY-Breast12 DOI: 10.1038/s41591-024-03261-7) en Tier 1.
- 3L: T-DM1 (EMILIA DOI: 10.1056/NEJMoa1209124) en Tier 1.
- Subtipos: her2_enriquecido y luminal_b_her2pos.
`
  },
  {
    slug: 'tn-metastasico',
    canonical: 'tn-metastasico',
    name: 'Triple negativo metastásico',
    focusNotes: `
Prioriza familias de la matriz TN metastásico:
- 1L PD-L1+: Pembrolizumab + quimioterapia CPS ≥ 10 (KEYNOTE-355 DOI: 10.1016/S0140-6736(20)32531-9, OS DOI: 10.1056/NEJMoa2202809) en Tier 1 y 2; Atezolizumab + nab-paclitaxel IC ≥ 1% (IMpassion130 DOI: 10.1056/NEJMoa1809615) en Tier 1 y 2. En Tier 3: quimioterapia convencional.
- 1L gBRCA+: Olaparib (OlympiAD DOI: 10.1056/NEJMoa1706450) o talazoparib (EMBRACA DOI: 10.1056/NEJMoa1802905) en Tier 1 y 2; carboplatino (TNT DOI: 10.1038/s41591-018-0009-7) en Tier 3.
- 2L: Sacituzumab govitecan (ASCENT DOI: 10.1056/NEJMoa2028485) en Tier 1; en Tier 2 y 3 quimioterapia convencional (eribulina, capecitabina).
- Subtipo: triple_negativo.
`
  }
];

async function generateScenarioCases(scenario: ScenarioConfig, options: { dryRun?: boolean } = {}) {
  const dbSlug = resolveDbScenarioSlug(scenario.slug);
  console.log(`\n======================================================`);
  console.log(`INICIANDO GENERACIÓN: ${scenario.name.toUpperCase()}`);
  console.log(`Slug DB: ${dbSlug} | Canonical: ${scenario.canonical}`);
  console.log(`======================================================`);

  if (options.dryRun) {
    console.log(`[DRY-RUN] Simulación de generación para ${scenario.name}: 20 casos (10 Tier 1, 6 Tier 2, 4 Tier 3).`);
    return;
  }

  // Tier 1: 10 casos en dos lotes de 5
  console.log(`\n--- Generando 10 casos para Tier 1 (2 lotes de 5) ---`);
  await generateContent({
    type: 'caso_clinico',
    scenarioSlug: dbSlug,
    tier: 1,
    batchSize: 5,
    count: 10,
    dryRun: false,
    isFixture: false,
    focusNotes: `Contexto específico de ${scenario.name} (Tier 1 - Recursos óptimos):\n${scenario.focusNotes}`
  });

  // Tier 2: 6 casos (lote de 5 + 1 individual)
  console.log(`\n--- Generando 6 casos para Tier 2 (1 lote de 5 + 1 individual) ---`);
  await generateContent({
    type: 'caso_clinico',
    scenarioSlug: dbSlug,
    tier: 2,
    batchSize: 5,
    count: 5,
    dryRun: false,
    isFixture: false,
    focusNotes: `Contexto específico de ${scenario.name} (Tier 2 - Recursos intermedios):\n${scenario.focusNotes}`
  });
  await generateContent({
    type: 'caso_clinico',
    scenarioSlug: dbSlug,
    tier: 2,
    count: 1,
    dryRun: false,
    isFixture: false,
    focusNotes: `Contexto específico de ${scenario.name} (Tier 2 - Recursos intermedios, caso adicional):\n${scenario.focusNotes}`
  });

  // Tier 3: 4 casos individuales
  console.log(`\n--- Generando 4 casos para Tier 3 (individuales) ---`);
  await generateContent({
    type: 'caso_clinico',
    scenarioSlug: dbSlug,
    tier: 3,
    count: 4,
    dryRun: false,
    isFixture: false,
    focusNotes: `Contexto específico de ${scenario.name} (Tier 3 - Recursos restringidos/esenciales OMS):\n${scenario.focusNotes}`
  });

  // Verificación automática
  console.log(`\n--- Ejecutando verificación automática de piezas en draft_ai para '${scenario.slug}' ---`);
  const verifyResult = await verifyDraftAi({
    duplicateThreshold: 0.85
  });
  console.log(`Verificación completada: ${verifyResult.autoVerified} piezas movidas a auto_verified, ${verifyResult.regenerated} regeneradas.`);

  // Reshuffle para balance de letras
  console.log(`\n--- Ejecutando reshuffle para balancear letras de opciones en '${scenario.slug}' ---`);
  try {
    const supabase = createPipelineSupabaseClient();
    const shuffleRes = await reshuffleScenarioQuestions(supabase, dbSlug);
    console.log(`Reshuffle completado en '${scenario.slug}': ${shuffleRes.shuffledQuestions} preguntas procesadas, balance alcanzado: ${shuffleRes.balanceCheck.passed}`);
  } catch (err: unknown) {
    console.warn(`Advertencia en reshuffle: ${(err as Error).message}`);
  }

  // Exportar lote de revisión
  console.log(`\n--- Exportando lote de revisión para escenario '${scenario.slug}' ---`);
  const exportResult = await exportReviewBatch({
    scenarioSlug: dbSlug,
    date: '2026-11-02',
    maxPerBatch: 50,
    outputFileName: '2026-11-02-ola2-lote1.md'
  });

  const root = getRepoRoot();
  const targetDir = path.resolve(root, `docs/review/${scenario.canonical}`);
  fs.mkdirSync(targetDir, { recursive: true });
  const targetFile = path.join(targetDir, '2026-11-02-ola2-lote1.md');

  if (exportResult.files.length > 0) {
    const sourceFile = exportResult.files[0];
    if (sourceFile !== targetFile && fs.existsSync(sourceFile)) {
      fs.copyFileSync(sourceFile, targetFile);
    }
    console.log(`Archivo de revisión generado en: ${targetFile}`);
  }
}

export async function runGenerateOla2(options: { scenario?: string; dryRun?: boolean } = {}): Promise<void> {
  const specificScenario = options.scenario;
  const scenariosToRun = specificScenario
    ? OLA2_SCENARIOS.filter((s) => s.slug === specificScenario || s.canonical === specificScenario)
    : OLA2_SCENARIOS;

  if (scenariosToRun.length === 0) {
    throw new Error(`Escenario '${specificScenario}' no reconocido en Ola 2.`);
  }

  for (const sc of scenariosToRun) {
    await generateScenarioCases(sc, { dryRun: options.dryRun });
  }

  console.log(`\n======================================================`);
  console.log(`GENERACIÓN DE OLA 2 · LOTE 1 COMPLETADA CON ÉXITO`);
  console.log(`======================================================`);
}
