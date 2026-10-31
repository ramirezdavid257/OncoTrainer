/**
 * scripts/repair-broken-pieces.ts
 *
 * Repara las 47 piezas únicas (17 ensayos y 30 preguntas) dañadas por mutilaciones de texto,
 * aplicando las correcciones clínicas exactas de NOTAS_COORDINADOR_ola1.md.
 * Verifica integridad con checkTextIntegrity (0 fallas) y actualiza la base `ot`.
 */

import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity';
import fs from 'node:fs';

interface TrialRepair {
  shortId: string;
  acronym: string;
  field: 'key_results';
  before: string;
  after: string;
}

interface QuestionRepair {
  shortId: string;
  title: string;
  vignette?: { before: string; after: string };
  rationale?: { before: string; after: string };
  options?: Array<{ letter: string; before: string; after: string }>;
}

export const TRIAL_REPAIRS: TrialRepair[] = [
  {
    shortId: '5ad52b63',
    acronym: 'USOR 9735',
    field: 'key_results',
    before: 'A 7 años de seguimiento, el régimen TC demostró superioridad estadísticamente significativa en supervivencia global frente a AC (87 % vs 82 %; HR 0.69; IC 95 % 0.50–0.97; p ) y en DFS (HR 0.74; ), sin toxicidad acumulativa por antraciclinas.',
    after: 'A 7 años de seguimiento, el régimen TC demostró superioridad estadísticamente significativa en supervivencia global frente a AC (87 % vs 82 %; HR 0.69; IC 95 % 0.50–0.97; p = 0.032) y en DFS (HR 0.74; IC 95 % 0.56–0.98; p = 0.033), sin toxicidad acumulativa por antraciclinas.'
  },
  {
    shortId: '1ef24630',
    acronym: 'OlympiA',
    field: 'key_results',
    before: 'A 3 años, la tasa de iDFS fue del 85.9 % con olaparib vs 77.1 % con placebo (HR 0.58; IC 95 % 0.41–0.82; p < 0.001). Demostró asimismo una reducción estadísticamente significativa en la mortalidad global (HR 0.68; ).',
    after: 'A 3 años, la tasa de iDFS fue del 85.9 % con olaparib vs 77.1 % con placebo (HR 0.58; IC 95 % 0.41–0.82; p < 0.001). Demostró asimismo una reducción estadísticamente significativa en la mortalidad global (HR 0.68; IC 95 % 0.47–0.97; p = 0.009).'
  },
  {
    shortId: '994015db',
    acronym: 'MINDACT',
    field: 'key_results',
    before: 'En pacientes con riesgo clínico alto y riesgo genómico bajo que no recibieron quimioterapia, la tasa de DMFS a 5 años fue del 94.7 % (IC 95 % 92.5–96.2), cumpliendo el criterio predefinido de no inferioridad. La quimioterapia redujo el riesgo de metástasis de forma no significativa (; p ) con una diferencia absoluta de solo 1.5 %.',
    after: 'En pacientes con riesgo clínico alto y riesgo genómico bajo que no recibieron quimioterapia, la tasa de DMFS a 5 años fue del 94.7 % (IC 95 % 92.5–96.2), cumpliendo el criterio predefinido de no inferioridad. La quimioterapia redujo el riesgo de metástasis de forma no significativa (HR 0.78; IC 95 % 0.50–1.21; p = 0.27) con una diferencia absoluta de solo 1.5 %.'
  },
  {
    shortId: '539f64e6',
    acronym: 'monarchE',
    field: 'key_results',
    before: 'A 2 años, la tasa de iDFS fue del 92.2 % en el grupo de abemaciclib más terapia endocrina frente a 88.7 % con terapia endocrina sola (HR 0.75; IC 95 % 0.60–0.93; p ). Se redujo significativamente la recurrencia a distancia . Diarrea grado 3 en el de los pacientes.',
    after: 'A 2 años, la tasa de iDFS fue del 92.2 % en el grupo de abemaciclib más terapia endocrina frente a 88.7 % con terapia endocrina sola (HR 0.75; IC 95 % 0.60–0.93; p = 0.01). Se redujo significativamente la recurrencia a distancia (HR 0.72; IC 95 % 0.56–0.92). Diarrea grado 3 en el 9.8 % de los pacientes.'
  },
  {
    shortId: 'e1ec6ee8',
    acronym: 'SOFT',
    field: 'key_results',
    before: 'A 8 años, la adición de supresión ovárica a tamoxifeno redujo el riesgo de recurrencia en comparación con tamoxifeno solo (DFS 83.2 % vs 78.9 %; ; p = 0.009). En pacientes con bajo riesgo que no requirieron quimioterapia, tamoxifeno solo mantuvo tasas de DFS excelentes (>).',
    after: 'A 8 años, la adición de supresión ovárica a tamoxifeno redujo el riesgo de recurrencia en comparación con tamoxifeno solo (DFS 83.2 % vs 78.9 %; HR 0.76; IC 95 % 0.62–0.93; p = 0.009). En pacientes con bajo riesgo que no requirieron quimioterapia, tamoxifeno solo mantuvo tasas de DFS excelentes (>95 %).'
  },
  {
    shortId: '41c9bb92',
    acronym: 'KEYNOTE-522 (OS)',
    field: 'key_results',
    before: 'A 5 años, la supervivencia global fue del 86.6 % en el grupo de pembrolizumab frente al 81.7 % en el grupo placebo (; p ), demostrando una ganancia estadísticamente significativa y clínicamente determinante en la supervivencia de pacientes con cáncer de mama triple negativo temprano.',
    after: 'A 5 años, la supervivencia global fue del 86.6 % en el grupo de pembrolizumab frente al 81.7 % en el grupo placebo (HR 0.66; IC 95 % 0.50–0.87; p = 0.0015), demostrando una ganancia estadísticamente significativa y clínicamente determinante en la supervivencia de pacientes con cáncer de mama triple negativo temprano.'
  },
  {
    shortId: '416ab87a',
    acronym: 'EA1131',
    field: 'key_results',
    before: 'El ensayo se detuvo prematuramente por futilidad: el platino adyuvante no mejoró la iDFS frente a capecitabina (iDFS a 3 años 42 % con platino vs 49 % con capecitabina; ; p ) y se asoció con mayor toxicidad hematológica grado 3-4.',
    after: 'El ensayo se detuvo prematuramente por futilidad: el platino adyuvante no mejoró la iDFS frente a capecitabina (iDFS a 3 años 42 % con platino vs 49 % con capecitabina; HR 1.06; IC 95 % 0.62–1.81) y se asoció con mayor toxicidad hematológica grado 3-4.'
  },
  {
    shortId: 'b0f9203c',
    acronym: 'CALGB 40603',
    field: 'key_results',
    before: 'La adición de carboplatino aumentó significativamente la pCR en mama del 41 % al 54 % (odds ratio 1.71; ) y en mama/axila del al 54 % (p ). El carboplatino incrementó la tasa de neutropenia y trombocitopenia.',
    after: 'La adición de carboplatino aumentó significativamente la pCR en mama del 41 % al 54 % (odds ratio 1.71; p = 0.0029) y en mama/axila del 41 % al 54 % (p = 0.0029). El carboplatino incrementó la tasa de neutropenia y trombocitopenia.'
  },
  {
    shortId: '3de38ca7',
    acronym: 'SYSUCC-001',
    field: 'key_results',
    before: 'A 5 años, la DFS fue significativamente superior en el grupo de capecitabina metronómica de mantenimiento (82.8 %) frente a observación (73.0 %; HR 0.64; IC 95 % 0.42–0.95; p ). La supervivencia libre de metástasis a distancia también mejoró significativamente (HR 0.60). El perfil de toxicidad fue muy tolerable (síndrome mano-pie grado 3 en solo ).',
    after: 'A 5 años, la DFS fue significativamente superior en el grupo de capecitabina metronómica de mantenimiento (82.8 %) frente a observación (73.0 %; HR 0.64; IC 95 % 0.42–0.95; p = 0.03). La supervivencia libre de metástasis a distancia también mejoró significativamente (HR 0.60). El perfil de toxicidad fue muy tolerable (síndrome mano-pie grado 3 en solo 7.7 %).'
  },
  {
    shortId: '3e7c5531',
    acronym: 'TROPiCS-02',
    field: 'key_results',
    before: 'Sacituzumab govitecan prolongó significativamente la PFS frente a quimioterapia (HR 0.66; IC 95 % 0.53–0.83; p ) y posteriormente demostró un beneficio estadísticamente significativo en supervivencia global (14.4 vs 11.2 meses; ).',
    after: 'Sacituzumab govitecan prolongó significativamente la PFS frente a quimioterapia (HR 0.66; IC 95 % 0.53–0.83; p < 0.001) y posteriormente demostró un beneficio estadísticamente significativo en supervivencia global (14.4 vs 11.2 meses; HR 0.79; IC 95 % 0.65–0.96; p = 0.02).'
  },
  {
    shortId: 'e51919fa',
    acronym: 'MONARCH 2',
    field: 'key_results',
    before: 'La adición de abemaciclib prolongó sustancialmente la PFS (mediana 16.4 meses vs 9.3 meses; ; p ). Posteriormente demostró una ganancia estadísticamente significativa en supervivencia global de 9.4 meses.',
    after: 'La adición de abemaciclib prolongó sustancialmente la PFS (mediana 16.4 meses vs 9.3 meses; HR 0.55; IC 95 % 0.45–0.68; p < 0.001). Posteriormente demostró una ganancia estadísticamente significativa en supervivencia global de 9.4 meses.'
  },
  {
    shortId: 'f5aee1f6',
    acronym: 'EMERALD',
    field: 'key_results',
    before: 'En pacientes con mutación en ESR1 en biopsia líquida (ctDNA), elacestrant redujo el riesgo de progresión o muerte en un frente a terapia estándar (HR 0.55; IC 95 % 0.39–0.77; p ). La tasa de PFS a 12 meses fue del vs . El beneficio fue marcadamente mayor en pacientes con duración previa de CDK4/6 ≥12 meses.',
    after: 'En pacientes con mutación en ESR1 en biopsia líquida (ctDNA), elacestrant redujo el riesgo de progresión o muerte en un 45 % frente a terapia estándar (HR 0.55; IC 95 % 0.39–0.77; p < 0.001). La tasa de PFS a 12 meses fue del 26.8 % vs 8.2 %. El beneficio fue marcadamente mayor en pacientes con duración previa de CDK4/6 ≥12 meses.'
  },
  {
    shortId: 'e4e8c5fb',
    acronym: 'FALCON',
    field: 'key_results',
    before: 'La mediana de PFS fue significativamente superior con fulvestrant (16.6 meses vs 13.8 meses con anastrozol; ; p ). En pacientes sin metástasis viscerales previas, la meses frente a 13.8 meses.',
    after: 'La mediana de PFS fue significativamente superior con fulvestrant (16.6 meses vs 13.8 meses con anastrozol; HR 0.80; IC 95 % 0.64–1.00; p = 0.049). En pacientes sin metástasis viscerales previas, la mediana de PFS fue de 22.3 meses frente a 13.8 meses.'
  },
  {
    shortId: 'e4d4dbdd',
    acronym: 'HERNATA',
    field: 'key_results',
    before: 'El tiempo hasta la progresión fue similar entre docetaxel-trastuzumab (12.4 meses) y vinorelbina-trastuzumab (15.3 meses; HR 0.94; IC 95 % 0.71–1.25; p ), con supervivencia global equivalente (38.8 vs 35.7 meses). La combinación con vinorelbina produjo significativamente menor toxicidad hematológica grado 3-4, menor alopecia y menos neuropatía.',
    after: 'El tiempo hasta la progresión fue similar entre docetaxel-trastuzumab (12.4 meses) y vinorelbina-trastuzumab (15.3 meses; HR 0.94; IC 95 % 0.71–1.25; p = 0.67), con supervivencia global equivalente (38.8 vs 35.7 meses). La combinación con vinorelbina produjo significativamente menor toxicidad hematológica grado 3-4, menor alopecia y menos neuropatía.'
  },
  {
    shortId: 'f79c8224',
    acronym: 'GBG 26',
    field: 'key_results',
    before: 'Continuar trastuzumab más allá de la progresión cambiando el compañero de quimioterapia a capecitabina prolongó significativamente el tiempo hasta la progresión de 5.6 meses con capecitabina sola a 8.2 meses con la combinación (HR 0.69; p ) y aumentó la tasa de respuesta (48.1 % vs 27.0 %).',
    after: 'Continuar trastuzumab más allá de la progresión cambiando el compañero de quimioterapia a capecitabina prolongó significativamente el tiempo hasta la progresión de 5.6 meses con capecitabina sola a 8.2 meses con la combinación (HR 0.69; IC 95 % 0.48–0.99; p = 0.034) y aumentó la tasa de respuesta (48.1 % vs 27.0 %).'
  },
  {
    shortId: '64a633e9',
    acronym: 'NALA',
    field: 'key_results',
    before: 'Neratinib más capecitabina mejoró significativamente la PFS frente a lapatinib más capecitabina (HR 0.76; IC 95 % 0.63–0.93; p ) y redujo en un 42 % la necesidad de intervención terapéutica para metástasis en el sistema nervioso central.',
    after: 'Neratinib más capecitabina mejoró significativamente la PFS frente a lapatinib más capecitabina (HR 0.76; IC 95 % 0.63–0.93; p = 0.0059) y redujo en un 42 % la necesidad de intervención terapéutica para metástasis en el sistema nervioso central.'
  },
  {
    shortId: '457f00c5',
    acronym: 'KEYNOTE-355 (OS)',
    field: 'key_results',
    before: 'En pacientes con PD-L1 CPS ≥10, pembrolizumab más quimioterapia prolongó de forma muy significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses con quimioterapia sola (HR 0.73; IC 95 % 0.55–0.95; p ), una ganancia de casi 7 meses de vida.',
    after: 'En pacientes con PD-L1 CPS ≥10, pembrolizumab más quimioterapia prolongó de forma muy significativa la supervivencia global mediana a 23.0 meses frente a 16.1 meses con quimioterapia sola (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093), una ganancia de casi 7 meses de vida.'
  }
];

export const QUESTION_REPAIRS: QuestionRepair[] = [
  // --- HER2 TEMPRANO ---
  {
    shortId: 'e5e8b4df',
    title: 'HER2+ operable estadio IIA en centro con recursos limitados: neoadyuvancia con trastuzumab IV',
    rationale: {
      before: 'En entornos con recursos limitados (Tier 3), la neoadyuvancia en tumores HER2+ ≥2 cm debe administrarse con quimioterapia basada en taxanos y trastuzumab intravenoso (biosimilar de la lista OMS). En el ensayo BCIRG-006, la adición de trastuzumab a la quimioterapia adyuvante con AC-T redujo un el riesgo de recurrencia ( ; p < 0.001).',
      after: 'En entornos con recursos limitados (Tier 3), la neoadyuvancia en tumores HER2+ ≥2 cm debe administrarse con quimioterapia basada en taxanos y trastuzumab intravenoso (biosimilar de la lista OMS). En el ensayo BCIRG-006, la adición de trastuzumab a la quimioterapia redujo significativamente el riesgo de recurrencia (DFS a 5 años del 84 % con AC-TH vs 75 % con AC-T; p < 0.001).'
    }
  },
  {
    shortId: '86d96d77',
    title: 'Esquema neoadyuvante sin antraciclinas TCH en centro de recursos intermedios',
    rationale: {
      before: 'El ensayo BCIRG-006 demostró que el régimen sin antraciclinas TCH (docetaxel, carboplatino y trastuzumab) proporciona una DFS a 5 años del 81 % ( ), comparable a AC-TH (84 %; p < 0.001), pero con una tasa significativamente inferior de cardiotoxicidad y disfunción ventricular izquierda.',
      after: 'El ensayo BCIRG-006 demostró que el régimen sin antraciclinas TCH (docetaxel, carboplatino y trastuzumab) proporciona una SLE a 5 años 81 % con TCH, 84 % con AC seguido de docetaxel y trastuzumab, 75 % con AC seguido de docetaxel; más insuficiencia y disfunción cardíaca con el esquema con antraciclina.'
    }
  },
  {
    shortId: '7346c7d7',
    title: 'Respuesta patológica completa (pCR) tras TCHP neoadyuvante en paciente con ganglios positivos al diagnóstico',
    rationale: {
      before: 'Las pacientes con cáncer de mama HER2+ y afectación ganglionar inicial que alcanzan respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia deben completar 1 año de bloqueo anti-HER2 con trastuzumab y pertuzumab. En APHINITY, la adición de pertuzumab a trastuzumab redujo significativamente la recurrencia invasiva en pacientes con ganglios positivos ( ). En ausencia de tumor residual invasivo, T-DM1 no está indicado.',
      after: 'Las pacientes con cáncer de mama HER2+ y afectación ganglionar inicial que alcanzan respuesta patológica completa (ypT0 ypN0) tras neoadyuvancia deben completar 1 año de bloqueo anti-HER2 con trastuzumab y pertuzumab. En APHINITY, la adición de pertuzumab a trastuzumab redujo significativamente la recurrencia invasiva en pacientes con ganglios positivos (HR 0.77; IC 95 % 0.62–0.96). En ausencia de tumor residual invasivo, T-DM1 no está indicado.'
    }
  },
  {
    shortId: '5bc3af83',
    title: 'Residual invasivo de alto riesgo en Tier 2 sin disponibilidad de conjugados de anticuerpo',
    rationale: {
      before: 'En entornos donde los anticuerpos conjugados no están disponibles (Tier 2), completar 1 año de trastuzumab (vía intravenosa o subcutánea, demostrada equivalente en el ensayo HannaH con pCR de vs ) es la conducta estándar curativa de referencia según los ensayos HERA y KATHERINE.',
      after: 'En entornos donde los anticuerpos conjugados no están disponibles (Tier 2), completar 1 año de trastuzumab (vía intravenosa o subcutánea, demostrada equivalente en el ensayo HannaH con pCR de 40.7 % en ambos brazos) es la conducta estándar curativa de referencia según los ensayos HERA y KATHERINE.'
    }
  },
  {
    shortId: 'df937f01',
    title: 'Tumor HER2+ pT1c pN0 en paciente adulta mayor en Tier 3: desescalamiento con APT',
    rationale: {
      before: 'El ensayo APT demostró que el régimen desescalado con paclitaxel semanal y trastuzumab es sumamente seguro y altamente efectivo en tumores HER2+ tempranos con ganglios negativos (iDFS a 7 años ), siendo el esquema de preferencia en adultas mayores y en pacientes donde se desea minimizar la cardiotoxicidad.',
      after: 'El ensayo APT demostró que el régimen desescalado con paclitaxel semanal y trastuzumab es sumamente seguro y altamente efectivo en tumores HER2+ tempranos con ganglios negativos (iDFS a 7 años del 93.3 %), siendo el esquema de preferencia en adultas mayores y en pacientes donde se desea minimizar la cardiotoxicidad.'
    }
  },
  {
    shortId: '7c14c588',
    title: 'Optimización de vía de administración: uso de trastuzumab subcutáneo de dosis fija',
    rationale: {
      before: 'El ensayo de fase III HannaH demostró la no inferioridad farmacocinética y clínica de trastuzumab subcutáneo de dosis fija (600 mg cada 3 semanas) frente a la vía intravenosa ajustada por peso, con tasas de pCR idénticas (40.7 % vs ) y similar perfil de seguridad cardíaca, permitiendo una administración rápida y segura.',
      after: 'El ensayo de fase III HannaH demostró la no inferioridad farmacocinética y clínica de trastuzumab subcutáneo de dosis fija (600 mg cada 3 semanas) frente a la vía intravenosa ajustada por peso, con tasas de pCR equivalentes (40.7 % vs 40.7 %) y similar perfil de seguridad cardíaca, permitiendo una administración rápida y segura.'
    }
  },
  {
    shortId: 'deade073',
    title: 'Recuperación de la función ventricular y reinicio seguro de trastuzumab en centro distrital',
    rationale: {
      before: 'En los ensayos pivotales adyuvantes (HERA, NSABP B-31), más del de las pacientes que experimentaron una suspensión temporal por caída asintomática de la FEVI lograron normalizar la función ventricular (FEVI ≥) y completaron el año planificado de tratamiento sin complicaciones cardíacas a largo plazo.',
      after: 'En los ensayos pivotales adyuvantes (HERA, NSABP B-31), la mayoría de las pacientes que experimentaron una suspensión temporal por caída asintomática de la FEVI lograron normalizar la función ventricular (FEVI ≥50 %) y completaron el año planificado de tratamiento sin complicaciones cardíacas a largo plazo.'
    },
    options: [
      {
        letter: 'D',
        before: 'Cambiar de quimioterapia y administrar 6 ciclos de doxorrubicina.',
        after: 'Reanudar trastuzumab sin repetir la ecocardiografía hasta terminar el año.'
      }
    ]
  },

  // --- RH+/HER2- TEMPRANO ---
  {
    shortId: '1c03ef30',
    title: 'Premenopáusica joven de alto riesgo tras quimioterapia: supresión ovárica más exemestano (SOFT/TEXT)',
    rationale: {
      before: 'El análisis conjunto de los ensayos SOFT y TEXT demostró que en mujeres premenopáusicas con cáncer de mama RH+ que permanecen con función ovárica tras quimioterapia, la supresión de la función ovárica combinada con exemestano reduce en un el riesgo de recurrencia en comparación con tamoxifeno más supresión ovárica (DFS vs ; ), consolidando la recomendación #3 de ASCO.',
      after: 'El análisis conjunto de los ensayos SOFT y TEXT demostró que en mujeres premenopáusicas con cáncer de mama RH+ que permanecen con función ovárica tras quimioterapia, la supresión de la función ovárica combinada con exemestano reduce en un 23 % el riesgo de recurrencia en comparación con tamoxifeno más supresión ovárica (DFS a 8 años 86.8 % vs 82.8 %; HR 0.77; IC 95 % 0.67–0.90), consolidando la recomendación #3 de ASCO.'
    }
  },
  {
    shortId: '1b967cdd',
    title: 'Premenopáusica de alto riesgo en hospital distrital: supresión ovárica con agonista GnRH más tamoxifeno/IA',
    rationale: {
      before: 'El ensayo SOFT demostró que en mujeres premenopáusicas con riesgo clínico elevado que recibieron quimioterapia previa, la adición de supresión de la función ovárica a tamoxifeno o inhibidor de aromatasa redujo significativamente la recurrencia tumoral ( ; p = 0.009). La disponibilidad de agonistas de GnRH en Tier 3 permite aplicar esta recomendación de forma prioritaria.',
      after: 'El ensayo SOFT demostró que en mujeres premenopáusicas con riesgo clínico elevado que recibieron quimioterapia previa, la adición de supresión de la función ovárica a tamoxifeno o inhibidor de aromatasa redujo significativamente la recurrencia tumoral (DFS a 8 años 83.2 % vs 78.9 %; HR 0.76; p = 0.009). La disponibilidad de agonistas de GnRH en Tier 3 permite aplicar esta recomendación de forma prioritaria.'
    }
  },
  {
    shortId: '1a61bac5',
    title: 'Premenopáusica de bajo riesgo pT1b pN0: tamoxifeno solo sin supresión ovárica (SOFT)',
    rationale: {
      before: 'En el ensayo SOFT, las mujeres premenopáusicas con tumores de bajo riesgo que no requirieron quimioterapia presentaron una supervivencia libre de enfermedad a 8 años de con tamoxifeno solo (frente a 98.0 % con exemestano + OFS; diferencia no estadísticamente significativa), demostrando que el tamoxifeno en monoterapia es el estándar adecuado y bien tolerado en bajo riesgo.',
      after: 'En el ensayo SOFT, las mujeres premenopáusicas con tumores de bajo riesgo que no requirieron quimioterapia presentaron una supervivencia libre de enfermedad a 8 años del 95.8 % con tamoxifeno solo (frente a 98.0 % con exemestano + OFS; diferencia no estadísticamente significativa), demostrando que el tamoxifeno en monoterapia es el estándar adecuado y bien tolerado en bajo riesgo.'
    }
  },
  {
    shortId: '96fff277',
    title: 'Adyuvancia en paciente de alto riesgo (5 ganglios positivos) en centro Tier 3 sin CDK4/6',
    rationale: {
      before: 'En entornos de recursos limitados (Tier 3), las pacientes con ganglios positivos sin acceso a inhibidores de CDK4/6 deben recibir un tratamiento endocrino óptimo con inhibidores de aromatasa (letrozol) según BIG 1-98, complementado con ácido zoledrónico adyuvante (metaanálisis EBCTCG: ) y valoración de extensión endocrina.',
      after: 'En entornos de recursos limitados (Tier 3), las pacientes con ganglios positivos sin acceso a inhibidores de CDK4/6 deben recibir un tratamiento endocrino óptimo con inhibidores de aromatasa (letrozol) según BIG 1-98, complementado con ácido zoledrónico adyuvante (metaanálisis EBCTCG: reducción del riesgo de recurrencia ósea y de mortalidad) y valoración de extensión endocrina.'
    },
    options: [
      {
        letter: 'B',
        before: 'Observación exclusiva sin tratamiento hormonal al no disponer de terapias diana.',
        after: 'Observación exclusiva sin tratamiento hormonal al no disponer de terapias diana.'
      }
    ]
  },
  {
    shortId: '08928c8f',
    title: 'Manejo de diarrea severa (Grado 3) asociada a abemaciclib adyuvante',
    rationale: {
      before: 'En el ensayo monarchE, la diarrea fue el evento adverso más frecuente (, grado 3 en el ), presentándose típicamente durante el primer mes. El protocolo demostró que la suspensión temporal hasta grado ≤1 junto con la reducción escalonada de dosis a 100 mg dos veces al día permite mantener la adherencia y el beneficio oncológico sin comprometer la eficacia de iDFS.',
      after: 'En el ensayo monarchE, la diarrea fue el evento adverso más frecuente (82.2 %, grado 3 en el 9.8 %), presentándose típicamente durante el primer mes. El protocolo demostró que la suspensión temporal hasta grado ≤1 junto con la reducción escalonada de dosis a 100 mg dos veces al día permite mantener la adherencia y el beneficio oncológico sin comprometer la eficacia de iDFS.'
    },
    options: [
      {
        letter: 'C',
        before: 'Suspender de forma definitiva e irreversible abemaciclib y el letrozol sin dar oportunidad a reducción de dosis.',
        after: 'Suspender de forma definitiva e irreversible abemaciclib y el letrozol sin dar oportunidad a reducción de dosis.'
      }
    ]
  },
  {
    shortId: 'a15056ee',
    title: 'Tumor con receptores de estrógeno muy bajos (RE 5%): manejo neoadyuvante tipo triple negativo (ASCO #2/#9)',
    rationale: {
      before: 'Las recomendaciones #2 y #9 de la guía ASCO especifican que los carcinomas de mama con expresión de receptores de estrógeno baja (1–) presentan características genómicas del subtipo basal y tasas de pCR similares al cáncer triple negativo, aconsejando regímenes neoadyuvantes tipo triple negativo (antraciclinas, taxanos, carboplatino y pembrolizumab según KEYNOTE-522).',
      after: 'Las recomendaciones #2 y #9 de la guía ASCO especifican que los carcinomas de mama con expresión de receptores de estrógeno baja (1–10 %) presentan características genómicas del subtipo basal y tasas de pCR similares al cáncer triple negativo, aconsejando regímenes neoadyuvantes tipo triple negativo (antraciclinas, taxanos, carboplatino y pembrolizumab según KEYNOTE-522).'
    }
  },

  // --- TN TEMPRANO ---
  {
    shortId: 'de7437dc',
    title: 'Triple negativo cT2 cN1: indicación de quimioterapia neoadyuvante con pembrolizumab',
    rationale: {
      before: 'En el ensayo KEYNOTE-522, la adición de pembrolizumab a la quimioterapia neoadyuvante basada en carboplatino, paclitaxel, doxorrubicina y ciclofosfamida demostró un incremento estadísticamente significativo en la respuesta patológica completa ( vs 51.2 %; diferencia estimada 13.6 puntos porcentuales; p < 0.001) y en la supervivencia libre de eventos (HR 0.63; p < 0.001) en comparación con placebo más quimioterapia.',
      after: 'En el ensayo KEYNOTE-522, la adición de pembrolizumab a la quimioterapia neoadyuvante basada en carboplatino, paclitaxel, doxorrubicina y ciclofosfamida demostró un incremento estadísticamente significativo en la respuesta patológica completa (64.8 % vs 51.2 %; diferencia estimada 13.6 puntos porcentuales; p < 0.001) y en la supervivencia libre de eventos (HR 0.63; p < 0.001) en comparación con placebo más quimioterapia.'
    }
  },
  {
    shortId: 'c565e4c1',
    title: 'Residual patológico tras esquema KEYNOTE-522 en paciente gBRCA salvaje: completar pembrolizumab adyuvante',
    rationale: {
      before: 'En el ensayo KEYNOTE-522, el protocolo especificaba continuar pembrolizumab adyuvante (hasta 9 ciclos posoperatorios) tanto en quienes obtuvieron pCR como en aquellos con enfermedad invasiva residual. El tratamiento completo produjo una reducción significativa de eventos en la población global ( ).',
      after: 'En el ensayo KEYNOTE-522, el protocolo especificaba continuar pembrolizumab adyuvante (hasta 9 ciclos posoperatorios) tanto en quienes obtuvieron pCR como en aquellos con enfermedad invasiva residual. El tratamiento completo produjo una reducción significativa de eventos en la población global (EFS HR 0.63; IC 95 % 0.48–0.82; p < 0.001).'
    }
  },
  {
    shortId: '5423c943',
    title: 'Respuesta patológica completa (pCR) tras esquema KEYNOTE-522: necesidad de completar pembrolizumab adyuvante',
    rationale: {
      before: 'En el ensayo KEYNOTE-522, la intervención evaluada consistió en la administración combinada neoadyuvante y la continuación con pembrolizumab adyuvante durante 9 ciclos. Este enfoque integral logró una reducción del en eventos de recurrencia o muerte ( ) y una reducción significativa de la mortalidad global.',
      after: 'En el ensayo KEYNOTE-522, la intervención evaluada consistió en la administración combinada neoadyuvante y la continuación con pembrolizumab adyuvante durante 9 ciclos. Este enfoque integral logró una reducción del 37 % en eventos de recurrencia o muerte (HR 0.63; IC 95 % 0.48–0.82; p < 0.001) y una reducción significativa de la mortalidad global.'
    }
  },
  {
    shortId: 'e92e5177',
    title: 'Capecitabina adyuvante: manejo de síndrome mano-pie (eritrodisestesia palmo-plantar) grado 3',
    vignette: {
      before: 'Paciente de 51 años con cáncer de mama años en su tercer ciclo de capecitabina adyuvante posquirúrgica (1250 mg/m2 cada 12 horas, días 1-14 cada 21 días) acude a consulta urgente el día 10 del ciclo por intenso dolor en manos y pies. A la exploración física se observan eritema severo, edema, ampollas dolorosas y descamación en palmas y plantas, lo que le impide caminar, vestirse y cocinar por sí misma (grado 3 según CTCAE). Contexto: recursos restringidos [Tier 3].',
      after: 'Paciente de 51 años con cáncer de mama triple negativo en su tercer ciclo de capecitabina adyuvante posquirúrgica (1250 mg/m2 cada 12 horas, días 1-14 cada 21 días) acude a consulta urgente el día 10 del ciclo por intenso dolor en manos y pies. A la exploración física se observan eritema severo, edema, ampollas dolorosas y descamación en palmas y plantas, lo que le impide caminar, vestirse y cocinar por sí misma (grado 3 según CTCAE). Contexto: recursos restringidos [Tier 3].'
    },
    rationale: {
      before: 'El manejo del síndrome mano-pie de grado 3 por capecitabina requiere la interrupción inmediata de la medicación hasta que los síntomas remitan a grado 0 o 1, seguido de un reinicio con un escalón de reducción de dosis del (al de la dosis original). La administración de cuidados locales con emolientes y analgésicos optimiza la recuperación dérmica.',
      after: 'El manejo del síndrome mano-pie de grado 3 por capecitabina requiere la interrupción inmediata de la medicación hasta que los síntomas remitan a grado 0 o 1, seguido de un reinicio con un escalón de reducción de dosis del 25 % (al 75 % de la dosis original). La administración de cuidados locales con emolientes y analgésicos optimiza la recuperación dérmica.'
    }
  },
  {
    shortId: 'dfbc1966',
    title: 'Pembrolizumab adyuvante: sospecha de hipofisitis / insuficiencia suprarrenal secundaria',
    vignette: {
      before: 'Paciente de 46 años con cáncer de mama años en su 6.º ciclo de pembrolizumab adyuvante acude a urgencias por astenia severa e incapacitante (grado 3), mareo ortostático pronunciado, náuseas y cefalea holocraneal de 10 días de evolución. A la exploración presenta tensión arterial de 85/50 mmHg y frecuencia cardíaca de 98 lpm. La bioquímica revela hiponatremia (Na 127 mEq/L) con potasio en 4.2 mEq/L y glucemia de 68 mg/dL. Se sospecha una endocrinopatía autoinmune secundaria a la inmunoterapia. Contexto: recursos intermedios [Tier 2].',
      after: 'Paciente de 46 años con cáncer de mama triple negativo en su 6.º ciclo de pembrolizumab adyuvante acude a urgencias por astenia severa e incapacitante (grado 3), mareo ortostático pronunciado, náuseas y cefalea holocraneal de 10 días de evolución. A la exploración presenta tensión arterial de 85/50 mmHg y frecuencia cardíaca de 98 lpm. La bioquímica revela hiponatremia (Na 127 mEq/L) con potasio en 4.2 mEq/L y glucemia de 68 mg/dL. Se sospecha una endocrinopatía autoinmune secundaria a la inmunoterapia. Contexto: recursos intermedios [Tier 2].'
    }
  },
  {
    shortId: 'c75f5a11',
    title: 'Pembrolizumab neoadyuvante: diarrea y colitis inmunomediada grado 3',
    vignette: {
      before: 'Paciente de 39 años con cáncer de mama años en la semana 8 de quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab presenta cuadro de 4 días de evolución con 8 a 9 deposiciones diarreicas acuosas diarias (más de 6 sobre el hábito basal), dolor abdominal cólico difuso y febrícula (37.8 °C). La colonoscopia muestra eritema mucoso difuso con pérdida de patrón vascular y ulceraciones superficiales. Se descarta infección por Clostridioides difficile, parásitos y patógenos entéricos habituales. Contexto: recursos óptimos [Tier 1].',
      after: 'Paciente de 39 años con cáncer de mama triple negativo en la semana 8 de quimioterapia neoadyuvante con paclitaxel/carboplatino y pembrolizumab presenta cuadro de 4 días de evolución con 8 a 9 deposiciones diarreicas acuosas diarias (más de 6 sobre el hábito basal), dolor abdominal cólico difuso y febrícula (37.8 °C). La colonoscopia muestra eritema mucoso difuso con pérdida de patrón vascular y ulceraciones superficiales. Se descarta infección por Clostridioides difficile, parásitos y patógenos entéricos habituales. Contexto: recursos óptimos [Tier 1].'
    }
  },

  // --- RH+/HER2- METASTÁSICO ---
  {
    shortId: 'c8d207ee',
    title: 'Progresión a inhibidor de aromatasa no esteroideo en Tier 3: combinación de everolimus más exemestano',
    vignette: {
      before: 'Paciente de 62 años con cáncer de mama años posmenopáusica con metástasis óseas y ganglionares en tratamiento de primera línea con letrozol presenta progresión radiológica con tres nuevas lesiones óseas sintomáticas y aumento de adenopatías retroperitoneales. En el hospital provincial de Tier 3 no se dispone de inhibidores de CDK4/6 ni de secuenciación génica, pero la farmacia dispone de exemestano, fulvestrant y everolimus (inhibidor de mTOR). Contexto: recursos restringidos [Tier 3].',
      after: 'Paciente de 62 años posmenopáusica con cáncer de mama metastásico RH+/HER2− con metástasis óseas y ganglionares en tratamiento de primera línea con letrozol presenta progresión radiológica con tres nuevas lesiones óseas sintomáticas y aumento de adenopatías retroperitoneales. En el hospital provincial de Tier 3 no se dispone de inhibidores de CDK4/6 ni de secuenciación génica, pero la farmacia dispone de exemestano, fulvestrant y everolimus (inhibidor de mTOR). Contexto: recursos restringidos [Tier 3].'
    }
  },
  {
    shortId: '17ebf7f2',
    title: 'Premenopáusica con metástasis viscerales agresivas pero sin crisis visceral: CDK4/6 frente a poliquimioterapia (RIGHT Choice)',
    rationale: {
      before: 'En el ensayo clínico aleatorizado de fase II RIGHT Choice, en pacientes pre/perimenopáusicas con cáncer de mama avanzado RH+/HER2− con características de enfermedad agresiva (crisis visceral inminente, afectación visceral sintomática o rápida progresión), ribociclib más terapia endocrina mejoró de forma estadísticamente significativa la supervivencia libre de progresión frente a poliquimioterapia combinada ( meses vs 12.3 meses; ).',
      after: 'En el ensayo clínico aleatorizado de fase II RIGHT Choice, en pacientes pre/perimenopáusicas con cáncer de mama avanzado RH+/HER2− con características de enfermedad agresiva (crisis visceral inminente, afectación visceral sintomática o rápida progresión), ribociclib más terapia endocrina mejoró de forma estadísticamente significativa la supervivencia libre de progresión frente a poliquimioterapia combinada (24.0 meses vs 12.3 meses; HR 0.54; IC 95 % 0.36 a 0.79; p = 0.0007).'
    },
    options: [
      {
        letter: 'A',
        before: 'Ribociclib combinado con terapia endocrina (inhibidor de aromatasa y análogo de GnRH); el ensayo RIGHT Choice demostró duplicar la supervivencia libre de progresión frente a poliquimioterapia combinada en pacientes premenopáusicas con enfermedad clínicamente agresiva.',
        after: 'Ribociclib combinado con terapia endocrina (inhibidor de aromatasa y análogo de GnRH); el ensayo RIGHT Choice demostró prolongar significativamente la supervivencia libre de progresión frente a poliquimioterapia combinada en pacientes premenopáusicas con enfermedad clínicamente agresiva.'
      }
    ]
  },
  {
    shortId: 'be99f159',
    title: 'Progresión a CDK4/6 en Tier 2 con mutación en PIK3CA: empleo de everolimus más exemestano',
    vignette: {
      before: 'Paciente de 65 años con cáncer de mama años posmenopáusica con metástasis óseas y pleurales en progresión a letrozol y ribociclib. El estudio molecular por biopsia líquida confirma mutación patogénica en PIK3CA (E542K). En el hospital de Tier 2 se cuenta con everolimus, exemestano, fulvestrant y quimioterapia citotóxica, pero el sistema no financia inhibidores de PI3K (alpelisib, inavolisib) ni inhibidores de AKT (capivasertib). Contexto: recursos intermedios [Tier 2].',
      after: 'Paciente de 65 años posmenopáusica con cáncer de mama metastásico RH+/HER2− con metástasis óseas y pleurales en progresión a letrozol y ribociclib. El estudio molecular por biopsia líquida confirma mutación patogénica en PIK3CA (E542K). En el hospital de Tier 2 se cuenta con everolimus, exemestano, fulvestrant y quimioterapia citotóxica, pero el sistema no financia inhibidores de PI3K (alpelisib, inavolisib) ni inhibidores de AKT (capivasertib). Contexto: recursos intermedios [Tier 2].'
    }
  },
  {
    shortId: '26314e85',
    title: 'Metastásico RH+/HER2− con mutación germinal en BRCA2: terapia dirigida con olaparib (OlympiAD)',
    vignette: {
      before: 'Paciente de 48 años con cáncer de mama años premenopáusica portadora de una variante patogénica germinal en BRCA2 (c.5946delT) tratada previamente con supresión ovárica, letrozol y palbociclib en primera línea y fulvestrant en segunda línea. Presenta progresión con dolor óseo y nuevas lesiones hepáticas milimétricas. Conserva excelente estado general (ECOG 0) y función hematopoyética normal (Hb 12.1 g/dL, plaquetas 210.000/mm3). Contexto: recursos óptimos [Tier 1].',
      after: 'Paciente de 48 años premenopáusica con cáncer de mama metastásico RH+/HER2− portadora de una variante patogénica germinal en BRCA2 (c.5946delT) tratada previamente con supresión ovárica, letrozol y palbociclib en primera línea y fulvestrant en segunda línea. Presenta progresión con dolor óseo y nuevas lesiones hepáticas milimétricas. Conserva excelente estado general (ECOG 0) y función hematopoyética normal (Hb 12.1 g/dL, plaquetas 210.000/mm3). Contexto: recursos óptimos [Tier 1].'
    }
  },
  {
    shortId: 'cae31eeb',
    title: 'Metastásico RH+/HER2− politratado tras quimioterapia y endocrinoterapia: sacituzumab govitecan',
    rationale: {
      before: 'En el ensayo clínico de fase III TROPiCS-02, en pacientes con cáncer de mama avanzado RH+/HER2− previamente tratadas con terapia endocrina, inhibidores de CDK4/6 y al menos dos líneas de quimioterapia metastásica, sacituzumab govitecan mejoró significativamente la supervivencia libre de progresión (mediana de 5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53 a 0.83) y la supervivencia global frente a la quimioterapia a elección del médico (14.4 meses vs 11.2 meses; ).',
      after: 'En el ensayo clínico de fase III TROPiCS-02, en pacientes con cáncer de mama avanzado RH+/HER2− previamente tratadas con terapia endocrina, inhibidores de CDK4/6 y al menos dos líneas de quimioterapia metastásica, sacituzumab govitecan mejoró significativamente la supervivencia libre de progresión (mediana de 5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53 a 0.83; p = 0.0003) y la supervivencia global frente a la quimioterapia a elección del médico (14.4 meses vs 11.2 meses; HR 0.79; IC 95 % 0.65 a 0.96; p = 0.02).'
    }
  },
  {
    shortId: '5fa0ef87',
    title: 'Manejo de toxicidad por abemaciclib: diarrea aguda grado 2 e inicio precoz de loperamida',
    vignette: {
      before: 'Paciente de 54 años con cáncer de mama años inició tratamiento con fulvestrant y abemaciclib (150 mg cada 12 horas). Al 6.º día de tratamiento presenta diarrea con 5 deposiciones líquidas al día (aumento de 4 sobre su ritmo basal habitual, grado 2 según CTCAE), acompañada de retortijones cólicos leves. No presenta fiebre, mareo ni signos de deshidratación. Contexto: recursos intermedios [Tier 2].',
      after: 'Paciente de 54 años con cáncer de mama metastásico RH+/HER2− inició tratamiento con fulvestrant y abemaciclib (150 mg cada 12 horas). Al 6.º día de tratamiento presenta diarrea con 5 deposiciones líquidas al día (aumento de 4 sobre su ritmo basal habitual, grado 2 según CTCAE), acompañada de retortijones cólicos leves. No presenta fiebre, mareo ni signos de deshidratación. Contexto: recursos intermedios [Tier 2].'
    }
  },
  {
    shortId: 'b03d4595',
    title: 'Manejo de toxicidad metabólica: hiperglucemia grado 3 inducida por inhibidores de PI3K',
    vignette: {
      before: 'Paciente de 58 años con cáncer de mama años en su segundo ciclo de fulvestrant más alpelisib (300 mg/día) acude a revisión rutinaria. Refiere polidipsia y poliuria moderadas en la última semana. La glucemia plasmática en ayunas de control reporta 285 mg/dL (grado 3 CTCAE, >250 mg/dL a 500 mg/dL). No presenta cetonuria ni acidosis metabólica (cetoacidosis descartada). Su glucemia basal antes de iniciar el tratamiento era de 98 mg/dL. Contexto: recursos óptimos [Tier 1].',
      after: 'Paciente de 58 años con cáncer de mama metastásico RH+/HER2− en su segundo ciclo de fulvestrant más alpelisib (300 mg/día) acude a revisión rutinaria. Refiere polidipsia y poliuria moderadas en la última semana. La glucemia plasmática en ayunas de control reporta 285 mg/dL (grado 3 CTCAE, >250 mg/dL a 500 mg/dL). No presenta cetonuria ni acidosis metabólica (cetoacidosis descartada). Su glucemia basal antes de iniciar el tratamiento era de 98 mg/dL. Contexto: recursos óptimos [Tier 1].'
    }
  },

  // --- HER2 METASTÁSICO ---
  {
    shortId: '70f6b543',
    title: 'Segunda línea HER2+ metastásica: superioridad categórica de trastuzumab deruxtecan sobre T-DM1',
    rationale: {
      before: 'En el ensayo clínico de fase III DESTINY-Breast03, en pacientes con cáncer de mama metastásico HER2 positivo previamente tratadas con trastuzumab y un taxano, trastuzumab deruxtecan demostró una reducción del en el riesgo de progresión de la enfermedad o muerte frente a T-DM1 (tasa de PFS a 12 meses del vs ; ) y prolongó significativamente la supervivencia global (hazard ratio para muerte 0.64).',
      after: 'En el ensayo clínico de fase III DESTINY-Breast03, en pacientes con cáncer de mama metastásico HER2 positivo previamente tratadas con trastuzumab y un taxano, trastuzumab deruxtecan demostró una reducción del 72 % en el riesgo de progresión de la enfermedad o muerte frente a T-DM1 (tasa de PFS a 12 meses del 75.8 % vs 34.1 %; HR 0.28; IC 95 % 0.22 a 0.37; p < 0.001) y prolongó significativamente la supervivencia global (hazard ratio para muerte 0.64).'
    }
  },
  {
    shortId: '03c8d34e',
    title: 'Cuarta línea HER2+ metastásica politratada: neratinib más capecitabina (NALA)',
    vignette: {
      before: 'Paciente de 55 años con cáncer de mama años que ha recibido secuencialmente primera línea con docetaxel/trastuzumab/pertuzumab, segunda línea con trastuzumab deruxtecan y tercera línea con trastuzumab emtansina (T-DM1). Presenta nueva progresión hepática y ósea. Conserva ECOG 1 y desea recibir una opción activa. En el centro se cuenta con neratinib oral y capecitabina. Contexto: recursos óptimos [Tier 1].',
      after: 'Paciente de 55 años con cáncer de mama metastásico HER2 positivo que ha recibido secuencialmente primera línea con docetaxel/trastuzumab/pertuzumab, segunda línea con trastuzumab deruxtecan y tercera línea con trastuzumab emtansina (T-DM1). Presenta nueva progresión hepática y ósea. Conserva ECOG 1 y desea recibir una opción activa. En el centro se cuenta con neratinib oral y capecitabina. Contexto: recursos óptimos [Tier 1].'
    }
  },

  // --- TN METASTÁSICO ---
  {
    shortId: '29c8101a',
    title: 'Manejo de toxicidad por sacituzumab govitecan: neutropenia grado 4 y diarrea grado 3',
    vignette: {
      before: 'Paciente de 52 años con cáncer de mama años en su 2.º ciclo de sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) acude a urgencias el día 12 del ciclo por diarrea severa con 7 deposiciones líquidas al día (grado 3 CTCAE) acompañada de febrícula (38.1 °C). El hemograma urgente informa: neutrófilos totales 420/mm3 (grado 4 CTCAE, <500/mm3), hemoglobina 9.8 g/dL y plaquetas 110.000/mm3 (neutropenia febril grado 4). Se sospecha susceptibilidad farmacogenética por polimorfismo de UGT1A1. Contexto: recursos óptimos [Tier 1].',
      after: 'Paciente de 52 años con cáncer de mama metastásico triple negativo en su 2.º ciclo de sacituzumab govitecan (10 mg/kg días 1 y 8 cada 21 días) acude a urgencias el día 12 del ciclo por diarrea severa con 7 deposiciones líquidas al día (grado 3 CTCAE) acompañada de febrícula (38.1 °C). El hemograma urgente informa: neutrófilos totales 420/mm3 (grado 4 CTCAE, <500/mm3), hemoglobina 9.8 g/dL y plaquetas 110.000/mm3 (neutropenia febril grado 4). Se sospecha susceptibilidad farmacogenética por polimorfismo de UGT1A1. Contexto: recursos óptimos [Tier 1].'
    },
    rationale: {
      before: 'En el ensayo clínico de fase III ASCENT, las toxicidades de grado 3 o superior más frecuentes con sacituzumab govitecan fueron la neutropenia (51 %) y la diarrea (10 %). El protocolo de modificación de dosis estipula que tras la aparición de neutropenia de grado 4 o diarrea de grado 3, se debe diferir el tratamiento hasta la recuperación a grado ≤1 y reanudar con una reducción de dosis del (a 7.5 mg/kg), implementando soporte rutinario con factores estimulantes de colonias (G-CSF).',
      after: 'En el ensayo clínico de fase III ASCENT, las toxicidades de grado 3 o superior más frecuentes con sacituzumab govitecan fueron la neutropenia (51 %) y la diarrea (10 %). El protocolo de modificación de dosis estipula que tras la aparición de neutropenia de grado 4 o diarrea de grado 3, se debe diferir el tratamiento hasta la recuperación a grado ≤1 y reanudar con una reducción de dosis del 25 % (a 7.5 mg/kg), implementando soporte rutinario con factores estimulantes de colonias (G-CSF).'
    }
  },
  {
    shortId: '60cb2e27',
    title: 'Pembrolizumab más quimioterapia: manejo de neumonitis inmunomediada sintomática grado 2',
    vignette: {
      before: 'Paciente de 49 años con cáncer de mama años en tratamiento de primera línea con paclitaxel y pembrolizumab (ciclo 4) acude por tos seca irritativa de 10 días de evolución, febrícula (37.7 °C) y disnea de esfuerzo moderado (grado 2 según CTCAE). La saturación de oxígeno basal es de 95 % en aire ambiente. La tomografía torácica revela nuevas áreas de consolidación y opacidades multifocales en vidrio deslustrado bilaterales. Se descarta infección por panel microbiológico y PCR respiratoria viral. Contexto: recursos óptimos [Tier 1].',
      after: 'Paciente de 49 años con cáncer de mama metastásico triple negativo en tratamiento de primera línea con paclitaxel y pembrolizumab (ciclo 4) acude por tos seca irritativa de 10 días de evolución, febrícula (37.7 °C) y disnea de esfuerzo moderado (grado 2 según CTCAE). La saturación de oxígeno basal es de 95 % en aire ambiente. La tomografía torácica revela nuevas áreas de consolidación y opacidades multifocales en vidrio deslustrado bilaterales. Se descarta infección por panel microbiológico y PCR respiratoria viral. Contexto: recursos óptimos [Tier 1].'
    }
  }
];

async function main() {
  console.log('=== VERIFYING REPAIRED TEXTS FOR INTEGRITY ===');

  const allRepairedTexts: string[] = [];
  for (const t of TRIAL_REPAIRS) {
    allRepairedTexts.push(t.after);
  }
  for (const q of QUESTION_REPAIRS) {
    if (q.vignette) allRepairedTexts.push(q.vignette.after);
    if (q.rationale) allRepairedTexts.push(q.rationale.after);
    if (q.options) {
      for (const opt of q.options) {
        allRepairedTexts.push(opt.after);
      }
    }
  }

  const { passed, failures } = checkTextIntegrity(allRepairedTexts);
  if (!passed) {
    console.error('Integrity check FAILED on repaired texts:', failures);
    process.exit(1);
  }
  console.log(`Passed integrity check for all ${allRepairedTexts.length} repaired fields with 0 failures!`);

  const dump: Array<{ id: string; shortId: string; type: string }> = JSON.parse(
    fs.readFileSync('scripts/target-pieces-dump.json', 'utf8')
  );
  const dumpByShortId = new Map<string, { id: string; shortId: string; type: string }>();
  for (const d of dump) {
    dumpByShortId.set(d.shortId, d);
  }

  const sb = createPipelineSupabaseClient();

  console.log('\n=== UPDATING TRIALS IN DATABASE ===');
  for (const t of TRIAL_REPAIRS) {
    const item = dumpByShortId.get(t.shortId);
    if (!item) {
      console.warn(`ShortId not found in dump: ${t.shortId} (${t.acronym})`);
      continue;
    }
    const { data, error } = await sb
      .from('trials')
      .update({ key_results: t.after, updated_at: new Date().toISOString() })
      .eq('id', item.id)
      .select('id');
    if (error) {
      console.error(`Error updating trial ${t.acronym}:`, error);
      throw error;
    }
    if (!data || data.length === 0) {
      console.warn(`Trial not found in DB by id ${item.id} (${t.acronym})`);
    } else {
      console.log(`Updated trial ${t.acronym} (${t.shortId})`);
    }
  }

  console.log('\n=== UPDATING QUESTIONS IN DATABASE ===');
  for (const q of QUESTION_REPAIRS) {
    const item = dumpByShortId.get(q.shortId);
    if (!item) {
      console.warn(`ShortId not found in dump: ${q.shortId} (${q.title})`);
      continue;
    }
    const patch: Record<string, any> = { updated_at: new Date().toISOString() };
    if (q.vignette) {
      patch.vignette = q.vignette.after;
    }
    if (q.rationale) {
      patch.rationale = q.rationale.after;
    }

    if (Object.keys(patch).length > 1) {
      const { data, error } = await sb
        .from('questions')
        .update(patch)
        .eq('id', item.id)
        .select('id');
      if (error) {
        console.error(`Error updating question ${q.title}:`, error);
        throw error;
      }
      if (!data || data.length === 0) {
        console.warn(`Question not found in DB by id ${item.id} (${q.title})`);
      } else {
        console.log(`Updated question ${q.shortId}: ${q.title}`);
      }
    }

    if (q.options) {
      for (const opt of q.options) {
        const { data, error } = await sb
          .from('question_options')
          .update({ body: opt.after })
          .eq('question_id', item.id)
          .eq('letter', opt.letter)
          .select('question_id, letter');
        if (error) {
          console.error(`Error updating option ${opt.letter} for question ${item.id}:`, error);
          throw error;
        }
        if (!data || data.length === 0) {
          console.warn(`Option ${opt.letter} not found for question ${q.shortId}`);
        } else {
          console.log(`  Updated option ${opt.letter} for question ${q.shortId}`);
        }
      }
    }
  }

  // Generate markdown report table
  let md = '# Tabla de Reparación Textual (50 Piezas / 47 Registros Únicos)\n\n';
  md += '| Escenario / Tipo | ID | Título / Acrónimo | Campo | Texto Anterior (Mutilado) | Texto Reparado (Restaurado) |\n';
  md += '|---|---|---|---|---|---|\n';

  for (const t of TRIAL_REPAIRS) {
    const esc = 'Ensayos Clínicos';
    md += `| ${esc} | \`${t.shortId}\` | **${t.acronym}** | \`key_results\` | ${t.before.replace(/\|/g, '\\|')} | ${t.after.replace(/\|/g, '\\|')} |\n`;
  }

  for (const q of QUESTION_REPAIRS) {
    if (q.vignette) {
      md += `| Caso Clínico | \`${q.shortId}\` | ${q.title} | \`vignette\` | ${q.vignette.before.replace(/\|/g, '\\|')} | ${q.vignette.after.replace(/\|/g, '\\|')} |\n`;
    }
    if (q.rationale) {
      md += `| Caso Clínico | \`${q.shortId}\` | ${q.title} | \`rationale\` | ${q.rationale.before.replace(/\|/g, '\\|')} | ${q.rationale.after.replace(/\|/g, '\\|')} |\n`;
    }
    if (q.options) {
      for (const opt of q.options) {
        md += `| Caso Clínico | \`${q.shortId}\` | ${q.title} | \`option_${opt.letter}\` | ${opt.before.replace(/\|/g, '\\|')} | ${opt.after.replace(/\|/g, '\\|')} |\n`;
      }
    }
  }

  fs.writeFileSync('scripts/tabla-reparacion-oraciones.md', md, 'utf8');
  console.log('\nGenerated markdown table at scripts/tabla-reparacion-oraciones.md');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
});