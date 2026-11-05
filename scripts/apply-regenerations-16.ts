import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';
import { resolveDbScenarioSlug } from '../pipeline/src/utils/scenarioSlug';
import * as crypto from 'crypto';

interface NewQuestionSpec {
  oldId: string;
  scenarioSlug: string;
  tier: number;
  difficulty: number;
  competency: string;
  kind: string;
  title: string;
  vignette: string;
  stem: string;
  rationale: string;
  guideline_ref: string;
  molecular_subtypes: string[];
  trialAcronyms: string[];
  options: Array<{
    letter: string;
    body: string;
    is_correct: boolean;
    explanation: string;
    drugs_used: string[];
  }>;
}

const NEW_QUESTIONS: NewQuestionSpec[] = [
  // 1. ff4c64f0 (orig 34cee02a) - tn-metastasico - Tier 3
  {
    oldId: 'ff4c64f0-1b48-4960-b21e-e5832b5f7c14',
    scenarioSlug: 'tn-metastasico',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Segunda línea de quimioterapia en cáncer de mama triple negativo metastásico en recursos limitados',
    vignette: 'Mujer de 52 años, premenopáusica, con carcinoma mamario triple negativo metastásico (RE 0%, RP 0%, HER2 0 por IHC, Ki-67 70%), con metástasis pulmonares en progresión tras haber completado primera línea con carboplatino y paclitaxel. Es atendida en un hospital público con recursos limitados (sin disponibilidad de anticuerpos conjugados ni eribulina). Presenta un estado funcional ECOG 1, con pruebas de función renal y hepática dentro de límites normales.',
    stem: '¿Cuál es el tratamiento sistémico de segunda línea de elección disponible en este entorno asistencial?',
    rationale: 'En cáncer de mama triple negativo metastásico en un entorno de recursos limitados, donde no se dispone de eribulina ni de anticuerpos conjugados como sacituzumab govitecan, la monoterapia con capecitabina oral (o vinorelbina) constituye la alternativa estándar recomendada con adecuada tolerabilidad y eficacia paliativa. El ensayo ASCENT evaluó sacituzumab govitecan frente a quimioterapia elegida por el médico (eribulina, vinorelbina, capecitabina o gemcitabina); en el brazo de quimioterapia de elección, la mediana de supervivencia libre de progresión fue de 1.7 meses (95% CI, 1.5 to 2.6) y la tasa de respuesta objetiva fue de 5%. En acceso completo, la opción preferente de guía en segunda línea sería sacituzumab govitecan.',
    guideline_ref: 'ESMO Metastatic Breast Cancer 2024: Sec 6.2 / NCCN Breast Cancer v4.2026: BINV-Q',
    molecular_subtypes: ['triple_negativo'],
    trialAcronyms: ['ASCENT'],
    options: [
      {
        letter: 'A',
        body: 'Capecitabina oral en monoterapia (1000 a 1250 mg/m² cada 12 horas, días 1 a 14 cada 21 días).',
        is_correct: true,
        explanation: 'Es la monoterapia citotóxica estándar recomendada y plenamente disponible en entornos de recursos limitados tras progresión a platinos y taxanos.',
        drugs_used: ['capecitabina']
      },
      {
        letter: 'B',
        body: 'Eribulina intravenosa en monoterapia (1.4 mg/m² los días 1 y 8 cada 21 días).',
        is_correct: false,
        explanation: 'Eribulina no está disponible en el entorno de recursos limitados; requiere al menos recursos limitados con pago parcial o acceso completo.',
        drugs_used: ['eribulina']
      },
      {
        letter: 'C',
        body: 'Sacituzumab govitecan intravenoso (10 mg/kg los días 1 y 8 cada 21 días).',
        is_correct: false,
        explanation: 'Es el estándar preferente en guías internacionales según el ensayo ASCENT, pero al ser un anticuerpo conjugado de alto costo solo está disponible en acceso completo.',
        drugs_used: ['sacituzumab govitecan']
      },
      {
        letter: 'D',
        body: 'Pembrolizumab intravenoso combinado con paclitaxel semanal.',
        is_correct: false,
        explanation: 'La inmunoterapia con inhibidores de punto de control no está disponible en recursos limitados y su beneficio se restringe a primera línea con PD-L1 positivo.',
        drugs_used: ['pembrolizumab', 'paclitaxel']
      },
      {
        letter: 'E',
        body: 'Suspensión de tratamiento citotóxico y mejor tratamiento de soporte paliativo exclusivo.',
        is_correct: false,
        explanation: 'La paciente mantiene buen estado funcional ECOG 1 y tiene indicación de recibir quimioterapia paliativa activa para control sintomático y de enfermedad.',
        drugs_used: []
      }
    ]
  },

  // 2. e7714cac (orig 4ad2ad42) - tn-metastasico - Tier 3
  {
    oldId: 'e7714cac-ecbc-4599-a2f4-f1c5602430c7',
    scenarioSlug: 'tn-metastasico',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Manejo de tercera línea en cáncer de mama triple negativo metastásico pretratado en recursos limitados',
    vignette: 'Mujer de 54 años con carcinoma mamario triple negativo metastásico (RE 0%, RP 0%, HER2 0 por IHC, Ki-67 65%), con ECOG 1, quien previamente recibió primera línea con paclitaxel y carboplatino, y segunda línea con capecitabina oral. Presenta progresión asintomática con nuevas lesiones hepáticas y nodulares. Es atendida en un hospital público con recursos limitados. Su hemograma y perfil bioquímico son adecuados.',
    stem: '¿Cuál es la opción de quimioterapia paliativa subsecuente más apropiada y disponible en este entorno asistencial?',
    rationale: 'En pacientes con cáncer de mama triple negativo metastásico pretratadas con taxanos, platinos y capecitabina, atendidas en un hospital con recursos limitados donde eribulina y los anticuerpos conjugados no están disponibles, la vinorelbina intravenosa en monoterapia (o gemcitabina) representa la mejor alternativa citotóxica aprobada y disponible. En el ensayo ASCENT, los agentes de quimioterapia elegidos por el médico incluyeron eribulina, vinorelbina, capecitabina y gemcitabina, mostrando una mediana de supervivencia global de 6.7 meses (95% CI, 5.8 to 7.7) en el grupo de quimioterapia. En acceso completo, la terapia de elección sería sacituzumab govitecan.',
    guideline_ref: 'ESMO Metastatic Breast Cancer 2024: Sec 6.3 / NCCN Breast Cancer v4.2026: BINV-12',
    molecular_subtypes: ['triple_negativo'],
    trialAcronyms: ['ASCENT'],
    options: [
      {
        letter: 'A',
        body: 'Vinorelbina intravenosa en monoterapia (25 a 30 mg/m² semanal).',
        is_correct: true,
        explanation: 'Es una opción citotóxica activa, con perfil de toxicidad manejable y plenamente disponible en recursos limitados tras progresión a taxanos y capecitabina.',
        drugs_used: ['vinorelbina']
      },
      {
        letter: 'B',
        body: 'Eribulina intravenosa (1.4 mg/m² los días 1 y 8 cada 21 días).',
        is_correct: false,
        explanation: 'Eribulina no está disponible en la canasta de recursos limitados de este centro asistencial.',
        drugs_used: ['eribulina']
      },
      {
        letter: 'C',
        body: 'Sacituzumab govitecan intravenoso en monoterapia.',
        is_correct: false,
        explanation: 'Anticuerpo conjugado de alto costo disponible exclusivamente en el entorno de acceso completo.',
        drugs_used: ['sacituzumab govitecan']
      },
      {
        letter: 'D',
        body: 'Trastuzumab deruxtecan intravenoso (5.4 mg/kg cada 3 semanas).',
        is_correct: false,
        explanation: 'Está indicado únicamente en tumores con expresión HER2-low (IHC 1+ o 2+/ISH negativo) en acceso completo, y la paciente es HER2-cero.',
        drugs_used: ['trastuzumab deruxtecan']
      },
      {
        letter: 'E',
        body: 'Mejor tratamiento de soporte exclusivo sin quimioterapia.',
        is_correct: false,
        explanation: 'Con estado funcional ECOG 1 y función orgánica preservada, la paciente es candidata a quimioterapia paliativa activa para control tumoral.',
        drugs_used: []
      }
    ]
  },

  // 3. 293b1adf (orig 3c5e9fc2) - rh-her2neg-metastasico - Tier 2
  {
    oldId: '293b1adf-2cde-49f4-85c2-8990fe9f6e55',
    scenarioSlug: 'rh-her2neg-metastasico',
    tier: 2,
    difficulty: 2,
    competency: 'toxicity_management',
    kind: 'clinical_case',
    title: 'Manejo de neutropenia grado 3 por palbociclib en cáncer de mama metastásico RH+/HER2−',
    vignette: 'Mujer de 62 años, posmenopáusica, con carcinoma mamario metastásico RH+/HER2− (RE 90%, RP 70%, HER2 1+, Ki-67 18%), en tratamiento de primera línea con palbociclib (125 mg/día, esquema 3 semanas sí y 1 semana no) y letrozol (2.5 mg/día). Es atendida en un centro con recursos limitados con pago parcial. Tras completar el ciclo 1 y su semana de descanso, acude el día 1 del ciclo 2 para control rutinario. Se encuentra asintomática y afebril. El hemograma muestra un recuento absoluto de neutrófilos (RAN) de 850/mcL (neutropenia grado 3).',
    stem: 'De acuerdo con la ficha técnica y guías de práctica clínica, ¿cuál es la conducta inmediata adecuada respecto a la administración de palbociclib?',
    rationale: 'En el ensayo clínico PALOMA-2, los eventos adversos de grado 3 o 4 más frecuentes con palbociclib más letrozol fueron neutropenia (en 66.4% frente a 1.4% con placebo), pero la neutropenia febril se reportó en solo 1.8% de los pacientes. La neutropenia inducida por inhibidores de CDK4/6 es mediada por senescencia de progenitores en médula ósea y no es apoptótica. Cuando se presenta neutropenia grado 3 (RAN entre 500 y 999/mcL) el día 1 de un ciclo, la conducta estandarizada consiste en diferir el inicio del ciclo hasta que el RAN se recupere a grado ≤ 2 (≥ 1000/mcL). Si es el primer episodio, se reanuda a la misma dosis de 125 mg/día; no se reduce dosis en el primer episodio ni se suspende definitivamente el fármaco.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: PALB-1 / ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.2',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['PALOMA-2'],
    options: [
      {
        letter: 'A',
        body: 'Diferir el inicio del ciclo 2, monitorizar el hemograma semanalmente hasta que el RAN se recupere a ≥ 1000/mcL y reanudar palbociclib a la dosis inicial de 125 mg/día.',
        is_correct: true,
        explanation: 'Es la pauta recomendada en ficha técnica: diferir el ciclo hasta recuperación del RAN a grado ≤ 2 y reanudar a 125 mg/día por tratarse del primer episodio de neutropenia grado 3.',
        drugs_used: ['palbociclib', 'letrozol']
      },
      {
        letter: 'B',
        body: 'Iniciar el ciclo 2 sin demora a dosis reducida de palbociclib de 100 mg/día junto con letrozol.',
        is_correct: false,
        explanation: 'No se debe iniciar el ciclo con un RAN menor de 1000/mcL el día 1; primero debe diferirse hasta su recuperación hematológica.',
        drugs_used: ['palbociclib', 'letrozol']
      },
      {
        letter: 'C',
        body: 'Iniciar el ciclo 2 a 125 mg/día administrando factor estimulante de colonias de granulocitos (filgrastim) profiláctico.',
        is_correct: false,
        explanation: 'El uso de G-CSF no se recomienda de rutina en neutropenia grado 3 no complicada inducida por CDK4/6i en pacientes afebriles.',
        drugs_used: ['palbociclib', 'letrozol', 'filgrastim']
      },
      {
        letter: 'D',
        body: 'Suspender permanentemente palbociclib y continuar tratamiento exclusivamente con letrozol.',
        is_correct: false,
        explanation: 'La neutropenia por CDK4/6 es rápidamente reversible al pausar el tratamiento y no justifica el retiro definitivo en un primer episodio.',
        drugs_used: ['letrozol']
      },
      {
        letter: 'E',
        body: 'Suspender palbociclib y letrozol e ingresar para antibióticoterapia empírica intravenosa de amplio espectro.',
        is_correct: false,
        explanation: 'La paciente se encuentra afebril y asintomática, por lo que no cumple criterios de neutropenia febril ni requiere hospitalización ni antibióticos.',
        drugs_used: []
      }
    ]
  },

  // 4. c5500f3c (orig 1485f471) - rh-her2neg-temprano - Tier 3
  {
    oldId: 'c5500f3c-fdec-4201-ba78-e50478338dba',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Hormonoterapia adyuvante en carcinoma de mama RH+/HER2− premenopáusica de alto riesgo en recursos limitados',
    vignette: 'Mujer de 38 años, premenopáusica, con carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 80%, HER2 0, Ki-67 30%, grado 3). Se somete a mastectomía y vaciamiento axilar, con estadificación patológica pT2 pN1a (tumor de 3.2 cm, 2 de 12 ganglios comprometidos por macrometástasis). Completa quimioterapia adyuvante con esquema de antraciclinas y taxanos. Es evaluada en un hospital con recursos limitados.',
    stem: '¿Cuál es la estrategia de hormonoterapia adyuvante de elección disponible en este entorno asistencial para optimizar la supervivencia libre de enfermedad?',
    rationale: 'En mujeres premenopáusicas con cáncer de mama RH+/HER2− de alto riesgo (jóvenes, ganglios positivos, tratadas con quimioterapia previa), el ensayo clínico SOFT demostró que la adición de supresión de la función ovárica (OFS) a tamoxifeno reduce significativamente el riesgo de recurrencia en comparación con tamoxifeno solo. En recursos limitados, la supresión de la función ovárica mediante agonistas de GnRH (goserelina) o cirugía combinada con tamoxifeno 20 mg/día constituye la conducta estándar recomendada.',
    guideline_ref: 'ESMO Early Breast Cancer 2024: Sec 4.3 / NCCN Breast Cancer v4.2026: BINV-12',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['SOFT', 'SOFT/TEXT'],
    options: [
      {
        letter: 'A',
        body: 'Supresión de la función ovárica (goserelina 3.6 mg cada 28 días) combinada con tamoxifeno oral (20 mg/día) durante 5 años.',
        is_correct: true,
        explanation: 'En premenopáusicas de alto riesgo tratadas con quimioterapia, la combinación de supresión ovárica más tamoxifeno es la conducta estándar y disponible en recursos limitados.',
        drugs_used: ['goserelina', 'tamoxifeno']
      },
      {
        letter: 'B',
        body: 'Tamoxifeno oral 20 mg/día en monoterapia durante 5 años sin supresión ovárica.',
        is_correct: false,
        explanation: 'En pacientes menores de 40 años con compromiso ganglionar que requirieron quimioterapia, tamoxifeno solo es subóptimo frente a la adición de supresión ovárica.',
        drugs_used: ['tamoxifeno']
      },
      {
        letter: 'C',
        body: 'Inhibidor de aromatasa (letrozol o anastrozol) en monoterapia oral sin supresión ovárica.',
        is_correct: false,
        explanation: 'Los inhibidores de aromatasa están estrictamente contraindicados en monoterapia en mujeres premenopáusicas con ovarios funcionantes.',
        drugs_used: ['letrozol']
      },
      {
        letter: 'D',
        body: 'Agonista de GnRH (goserelina) en monoterapia exclusiva sin modulador ni inhibidor endocrino.',
        is_correct: false,
        explanation: 'La monoterapia con agonistas de GnRH es insuficiente como adyuvancia endocrina y siempre debe asociarse a tamoxifeno o a un inhibidor de aromatasa.',
        drugs_used: ['goserelina']
      },
      {
        letter: 'E',
        body: 'Tamoxifeno oral combinado con abemaciclib durante 2 años sin supresión ovárica.',
        is_correct: false,
        explanation: 'Los inhibidores de CDK4/6 como abemaciclib no están disponibles en recursos limitados y en premenopáusicas requieren obligatoriamente supresión ovárica.',
        drugs_used: ['tamoxifeno', 'abemaciclib']
      }
    ]
  },

  // 5. 1a7ed325 (orig 2a2f6684) - rh-her2neg-temprano - Tier 2
  {
    oldId: '1a7ed325-7620-4349-b15e-b57eb3f136f4',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Intensificación de terapia adyuvante con abemaciclib en cáncer de mama RH+/HER2− de alto riesgo',
    vignette: 'Mujer de 56 años, posmenopáusica, con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 80%, HER2 0, Ki-67 28%). Se realiza cirugía definitiva con reporte anatomopatológico de pT3 pN1a (tumor de 5.2 cm, 2 de 10 ganglios con metástasis, grado histológico 2). Completa quimioterapia adyuvante basada en antraciclinas y taxanos, seguida de radioterapia locorregional. Es atendida en un centro con recursos limitados con pago parcial.',
    stem: '¿Cuál es la estrategia de hormonoterapia adyuvante intensificada recomendada y disponible en este entorno asistencial?',
    rationale: 'En el ensayo clínico fase 3 monarchE, pacientes con cáncer de mama temprano RH+/HER2− y alto riesgo clínico-patológico (definido como ≥ 4 ganglios positivos, o 1 a 3 ganglios positivos con tumor ≥ 5 cm, grado 3 o Ki-67 central ≥ 20%) fueron aleatorizadas a terapia endocrina con o sin abemaciclib (150 mg dos veces al día por 2 años). En el análisis interino preplanificado de eficacia, entre 5,637 pacientes aleatorizadas se observaron 323 eventos de IDFS. Abemaciclib más terapia endocrina demostró una supervivencia libre de enfermedad invasiva superior frente a terapia endocrina sola (P = .01; hazard ratio, 0.75; 95% CI, 0.60 to 0.93), con tasas de IDFS a 2 años de 92.2% frente a 88.7%. La paciente cumple los criterios de la cohorte 1 (pT3 ≥ 5 cm y pN1a con Ki-67 28%), por lo que abemaciclib por 2 años más un inhibidor de aromatasa es la terapia de elección.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-11 / ESMO Early Breast Cancer 2024: Sec 4.2',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['monarchE'],
    options: [
      {
        letter: 'A',
        body: 'Inhibidor de aromatasa oral (letrozol 2.5 mg/día o anastrozol 1 mg/día) combinado con abemaciclib oral (150 mg cada 12 horas de forma continua durante 2 años).',
        is_correct: true,
        explanation: 'Es el esquema estándar de intensificación adyuvante respaldado por monarchE para pacientes con 1 a 3 ganglios y tumor ≥ 5 cm o Ki-67 ≥ 20%, disponible en recursos limitados con pago parcial.',
        drugs_used: ['letrozol', 'abemaciclib']
      },
      {
        letter: 'B',
        body: 'Inhibidor de aromatasa oral en monoterapia durante 5 años sin adición de inhibidores de ciclo celular.',
        is_correct: false,
        explanation: 'La monoterapia endocrina resulta subóptima al prescindir de la intensificación con abemaciclib en una paciente con criterios de alto riesgo clínico-patológico de monarchE.',
        drugs_used: ['letrozol']
      },
      {
        letter: 'C',
        body: 'Inhibidor de aromatasa combinado con ribociclib a 600 mg al día por 3 años.',
        is_correct: false,
        explanation: 'La dosis de 600 mg al día es la dosis utilizada en enfermedad metastásica; la dosis adyuvante evaluada en NATALEE fue de 400 mg al día.',
        drugs_used: ['letrozol', 'ribociclib']
      },
      {
        letter: 'D',
        body: 'Inhibidor de aromatasa oral combinado con olaparib durante 1 año.',
        is_correct: false,
        explanation: 'Olaparib adyuvante requiere la presencia documentada de una mutación germinal patogénica en BRCA1/2 según el ensayo OlympiA, que no se reporta en este caso.',
        drugs_used: ['letrozol', 'olaparib']
      },
      {
        letter: 'E',
        body: 'Inhibidor de aromatasa combinado con trastuzumab deruxtecan adyuvante por 14 ciclos.',
        is_correct: false,
        explanation: 'Trastuzumab deruxtecan no tiene indicación en adyuvancia en cáncer de mama luminal y además es exclusivo del entorno de acceso completo.',
        drugs_used: ['letrozol', 'trastuzumab deruxtecan']
      }
    ]
  },

  // 6. 4b4bbd2d (orig 627663dd) - rh-her2neg-temprano - Tier 3
  {
    oldId: '4b4bbd2d-1f9e-4aa7-978e-a676845e9a1e',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 3,
    difficulty: 1,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Hormonoterapia adyuvante en premenopáusica con cáncer de mama luminal de riesgo intermedio en recursos limitados',
    vignette: 'Mujer de 46 años, premenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− (RE 95%, RP 90%, HER2 1+ por IHC, Ki-67 10%, grado histológico 1). Se le realiza cirugía conservadora de mama con biopsia de ganglio centinela, confirmando estadio patológico pT2 pN0 (tumor de 2.4 cm, 0 de 3 ganglios centinela afectados). Es evaluada en un hospital público con recursos limitados.',
    stem: '¿Cuál es el tratamiento adyuvante sistémico estándar y disponible de elección para esta paciente?',
    rationale: 'En mujeres premenopáusicas con cáncer de mama temprano RH+/HER2− de características tumorales de bajo riesgo biológico (Luminal A, Ki-67 10%, grado histológico 1) y ganglios axilares negativos (pN0), el tratamiento hormonal con tamoxifeno 20 mg/día por 5 a 10 años constituye el estándar de oro adyuvante. El metaanálisis de EBCTCG confirmó el beneficio sostenido de tamoxifeno en reducir la recurrencia y la mortalidad por cáncer de mama. En un hospital con recursos limitados, tamoxifeno es el agente esencial plenamente disponible.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.1',
    molecular_subtypes: ['luminal_a'],
    trialAcronyms: ['EBCTCG dosis densas'],
    options: [
      {
        letter: 'A',
        body: 'Tamoxifeno oral 20 mg/día durante 5 a 10 años.',
        is_correct: true,
        explanation: 'Es el estándar de adyuvancia endocrina en premenopáusicas con tumores Luminal A pT2 pN0, altamente eficaz y disponible en recursos limitados.',
        drugs_used: ['tamoxifeno']
      },
      {
        letter: 'B',
        body: 'Anastrozol oral 1 mg/día en monoterapia durante 5 años.',
        is_correct: false,
        explanation: 'Los inhibidores de aromatasa en monoterapia están contraindicados en mujeres premenopáusicas debido a que inducen hiperestimulación ovárica.',
        drugs_used: ['anastrozol']
      },
      {
        letter: 'C',
        body: 'Quimioterapia adyuvante con esquema de antraciclinas y taxanos seguida de tamoxifeno.',
        is_correct: false,
        explanation: 'En tumores pN0 con perfil biológico Luminal A (grado 1, Ki-67 10%), la quimioterapia citotóxica no aporta beneficio significativo frente al tratamiento endocrino solo.',
        drugs_used: ['tamoxifeno']
      },
      {
        letter: 'D',
        body: 'Inhibidor de aromatasa combinado con abemaciclib oral durante 2 años.',
        is_correct: false,
        explanation: 'Abemaciclib está indicado en pacientes de alto riesgo con compromiso ganglionar según monarchE, y no está disponible en recursos limitados.',
        drugs_used: ['anastrozol', 'abemaciclib']
      },
      {
        letter: 'E',
        body: 'Terapia endocrina combinada con tamoxifeno más anastrozol de forma simultánea.',
        is_correct: false,
        explanation: 'La combinación simultánea de tamoxifeno e inhibidores de aromatasa no aporta beneficio adicional y demostró mayor toxicidad en el ensayo ATAC.',
        drugs_used: ['tamoxifeno', 'anastrozol']
      }
    ]
  },

  // 7. c14f7e69 (orig 99228071) - rh-her2neg-temprano - Tier 1
  {
    oldId: 'c14f7e69-3e99-46ce-a896-257712ee9341',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 1,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Selección de quimioterapia adyuvante sin antraciclinas en cáncer de mama RH+/HER2− con comorbilidad cardíaca',
    vignette: 'Mujer de 64 años, posmenopáusica, con carcinoma mamario temprano RH+/HER2− (RE 85%, RP 60%, HER2 0, Ki-67 26%). Se le realiza mastectomía y vaciamiento axilar, con reporte patológico pT2 pN1a (tumor de 3.2 cm, 2 de 12 ganglios comprometidos). Cuenta con antecedente de infarto agudo de miocardio hace 3 años y ecocardiograma basal con fracción de eyección del ventrículo izquierdo (FEVI) del 48%. Es evaluada en un centro con acceso completo.',
    stem: '¿Cuál es el esquema de quimioterapia adyuvante de elección para minimizar la cardiotoxicidad garantizando eficacia comprobada según el ensayo clínico USOR 9735?',
    rationale: 'En el ensayo clínico USOR 9735, pacientes con cáncer de mama operable fueron aleatorizadas a recibir 4 ciclos de docetaxel 75 mg/m² más ciclofosfamida 600 mg/m² (TC) frente a 4 ciclos de doxorrubicina 60 mg/m² más ciclofosfamida 600 mg/m² (AC) cada 3 semanas. A una mediana de seguimiento de 7 años, la supervivencia libre de enfermedad (DFS) favoreció significativamente a TC frente a AC (81% vs 75%; P = .033; hazard ratio [HR], 0.74; 95% CI, 0.56 to 0.98), y la supervivencia global (OS) también mejoró significativamente (87% vs 82%; P = .032; HR, 0.69; 95% CI, 0.50 to 0.97). En una paciente con cardiopatía previa y FEVI limítrofe del 48%, el esquema TC por 4 ciclos evita por completo la toxicidad miocárdica de las antraciclinas con superioridad clínica demostrada.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-10 / ESMO Early Breast Cancer 2024: Sec 4.1',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['USOR 9735'],
    options: [
      {
        letter: 'A',
        body: 'Cuatro ciclos de docetaxel 75 mg/m² más ciclofosfamida 600 mg/m² (TC) cada 21 días.',
        is_correct: true,
        explanation: 'En USOR 9735, TC demostró superioridad sobre AC en DFS (HR 0.74) y OS (HR 0.69 a 7 años), ofreciendo un perfil no cardiotóxico ideal para disfunción ventricular.',
        drugs_used: ['docetaxel', 'ciclofosfamida']
      },
      {
        letter: 'B',
        body: 'Cuatro ciclos de doxorrubicina 60 mg/m² más ciclofosfamida 600 mg/m² (AC) cada 21 días.',
        is_correct: false,
        explanation: 'Las antraciclinas conllevan riesgo acumulativo irreversible de miocardiopatía e insuficiencia cardíaca, estando contraindicadas con FEVI del 48%.',
        drugs_used: ['doxorrubicina', 'ciclofosfamida']
      },
      {
        letter: 'C',
        body: 'Seis ciclos de fluorouracilo, epirrubicina y ciclofosfamida (FEC) seguidos de docetaxel.',
        is_correct: false,
        explanation: 'Esquema con dosis acumulada elevada de antraciclina que incrementa significativamente el riesgo de descompensación cardíaca.',
        drugs_used: ['epirrubicina', 'ciclofosfamida', 'docetaxel']
      },
      {
        letter: 'D',
        body: 'Paclitaxel semanal en monoterapia durante 12 semanas.',
        is_correct: false,
        explanation: 'La monoterapia con taxano sin agente alquilante resulta inferior al esquema de combinación TC en adyuvancia con compromiso ganglionar.',
        drugs_used: ['paclitaxel']
      },
      {
        letter: 'E',
        body: 'Omitir la quimioterapia adyuvante e iniciar exclusivamente letrozol en monoterapia.',
        is_correct: false,
        explanation: 'Con afectación ganglionar macrometastásica y Ki-67 del 26%, la paciente se beneficia de quimioterapia adyuvante previa a la terapia endocrina.',
        drugs_used: ['letrozol']
      }
    ]
  },

  // 8. c63296d3 (orig a66bc9cd) - rh-her2neg-temprano - Tier 2
  {
    oldId: 'c63296d3-95c4-4888-ae5c-5cc45c4171e0',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Terapia adyuvante con olaparib en cáncer de mama RH+/HER2− con mutación germinal BRCA1 y enfermedad residual post-neoadyuvancia',
    vignette: 'Mujer de 39 años, premenopáusica, con mutación patogénica germinal confirmada en BRCA1, diagnosticada con carcinoma mamario estadio IIIB (cT3 cN1 M0) RH+/HER2− (RE 80%, RP 40%, HER2 1+, grado 3). Recibe quimioterapia neoadyuvante con 4 ciclos de AC dosis densa seguidos de 4 ciclos de paclitaxel. En la cirugía definitiva (mastectomía con vaciamiento axilar), el estudio patológico demuestra enfermedad residual invasiva significativa: ypT2 ypN1a (tumor residual de 2.8 cm, 2 de 14 ganglios con metástasis), con puntaje CPS+EG de 4. Es evaluada en un centro con recursos limitados con pago parcial.',
    stem: '¿Cuál es el tratamiento adyuvante sistémico de elección recomendado para reducir el riesgo de recurrencia invasiva según el ensayo clínico OlympiA?',
    rationale: 'En el ensayo clínico fase 3 OlympiA, pacientes con cáncer de mama temprano HER2− de alto riesgo y mutación patogénica germinal en BRCA1 o BRCA2 fueron asignadas tras completar quimioterapia y cirugía a recibir olaparib adyuvante (300 mg dos veces al día durante 1 año) o placebo. Para pacientes con receptores hormonales positivos que recibieron quimioterapia neoadyuvante, la elegibilidad requería enfermedad residual invasiva y un puntaje CPS+EG ≥ 3. La tasa de supervivencia libre de enfermedad invasiva a 3 años fue del 85.9% en el grupo de olaparib frente al 77.1% en el grupo placebo (diferencia, 8.8 puntos porcentuales; 95% CI, 4.5 to 13.0; hazard ratio para enfermedad invasiva o muerte, 0.58; 99.5% CI, 0.41 to 0.82; P < 0.001). En esta paciente premenopáusica con residual ypT2 ypN1a y CPS+EG de 4, olaparib combinado con terapia endocrina adyuvante (supresión ovárica más inhibidor de aromatasa o tamoxifeno) es la conducta de elección.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.4',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['OlympiA'],
    options: [
      {
        letter: 'A',
        body: 'Olaparib oral (300 mg cada 12 horas durante 1 año) en combinación con supresión de la función ovárica y terapia endocrina adyuvante.',
        is_correct: true,
        explanation: 'En pacientes RH+ con gBRCA1 y residual post-neoadyuvancia con puntaje CPS+EG ≥ 3, OlympiA demostró reducción significativa de recurrencia (HR 0.58; P < 0.001) con olaparib por 1 año.',
        drugs_used: ['olaparib', 'goserelina', 'tamoxifeno']
      },
      {
        letter: 'B',
        body: 'Capecitabina oral en monoterapia durante 6 a 8 ciclos (días 1 a 14 cada 21 días) seguida de terapia endocrina.',
        is_correct: false,
        explanation: 'El beneficio de capecitabina post-neoadyuvante en CREATE-X se evidenció en triple negativo residual, mientras que en portadoras de gBRCA con residuo el inhibidor de PARP olaparib es prioritario.',
        drugs_used: ['capecitabina', 'tamoxifeno']
      },
      {
        letter: 'C',
        body: 'Supresión ovárica con goserelina combinada con tamoxifeno en monoterapia omitiendo inhibidores de PARP.',
        is_correct: false,
        explanation: 'Omitir olaparib priva a la paciente de una reducción sustancial de recurrencia en una población de alto riesgo molecular validada por OlympiA.',
        drugs_used: ['goserelina', 'tamoxifeno']
      },
      {
        letter: 'D',
        body: 'Trastuzumab emtansina (T-DM1) intravenoso durante 14 ciclos.',
        is_correct: false,
        explanation: 'T-DM1 está indicado exclusivamente en tumores HER2-positivos con enfermedad residual tras neoadyuvancia según el ensayo KATHERINE, no en HER2-negativos.',
        drugs_used: ['trastuzumab emtansina']
      },
      {
        letter: 'E',
        body: 'Pembrolizumab adyuvante durante 9 ciclos combinado con tamoxifeno.',
        is_correct: false,
        explanation: 'La inmunoterapia adyuvante post-neoadyuvancia está indicada en cáncer triple negativo según KEYNOTE-522, no en tumores luminales RH-positivos.',
        drugs_used: ['pembrolizumab', 'tamoxifeno']
      }
    ]
  },

  // 9. 2aced0ba (orig c499df68) - rh-her2neg-temprano - Tier 3
  {
    oldId: '2aced0ba-6d60-4e7e-9f64-80b200454298',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Manejo endocrino adyuvante ante contraindicación tromboembólica mayor en recursos limitados',
    vignette: 'Mujer de 42 años, premenopáusica, operada de carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 80%, HER2 0, Ki-67 20%, pT2 pN1a). Cuenta con antecedente de trombosis venosa profunda iliofemoral y tromboembolismo pulmonar masivo durante su último embarazo. Finaliza quimioterapia adyuvante. Es atendida en un hospital público con recursos limitados.',
    stem: 'Ante la contraindicación absoluta para tamoxifeno por enfermedad tromboembólica venosa previa grave, ¿cuál es la estrategia de hormonoterapia adyuvante de elección disponible en este entorno asistencial?',
    rationale: 'El tamoxifeno incrementa el riesgo de eventos tromboembólicos venosos y está formalmente contraindicado en pacientes con antecedentes de trombosis venosa profunda o tromboembolismo pulmonar mayor. En mujeres premenopáusicas con esta contraindicación que requieren hormonoterapia adyuvante, la alternativa estándar consiste en la supresión de la función ovárica (quirúrgica mediante salpingo-ooforectomía bilateral o médica mediante agonistas de GnRH como goserelina) combinada con un inhibidor de aromatasa oral (anastrozol o letrozol). En recursos limitados, tanto los análogos de GnRH como la cirugía ovárica y los inhibidores de aromatasa forman parte de la canasta disponible.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-12 / ESMO Early Breast Cancer 2024: Sec 4.3',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['SOFT/TEXT'],
    options: [
      {
        letter: 'A',
        body: 'Supresión ovárica (ooforectomía bilateral o goserelina 3.6 mg cada 28 días) combinada con un inhibidor de aromatasa oral (anastrozol 1 mg/día o letrozol 2.5 mg/día).',
        is_correct: true,
        explanation: 'Permite evitar de forma segura el riesgo tromboembólico del tamoxifeno, logrando un control endocrino óptimo con recursos disponibles en este entorno.',
        drugs_used: ['goserelina', 'anastrozol']
      },
      {
        letter: 'B',
        body: 'Tamoxifeno oral 20 mg/día asociado a anticoagulación profiláctica prolongada con rivaroxabán.',
        is_correct: false,
        explanation: 'Tamoxifeno está contraindicado en pacientes con tromboembolismo pulmonar previo; la anticoagulación profiláctica no elimina el riesgo y añade toxicidad hemorrágica.',
        drugs_used: ['tamoxifeno']
      },
      {
        letter: 'C',
        body: 'Inhibidor de aromatasa oral (anastrozol o letrozol) en monoterapia sin supresión ovárica.',
        is_correct: false,
        explanation: 'En premenopáusicas sin supresión ovárica, los inhibidores de aromatasa no son eficaces para bloquear la producción estrogénica periférica y provocan hiperestimulación ovárica.',
        drugs_used: ['anastrozol']
      },
      {
        letter: 'D',
        body: 'Raloxifeno oral 60 mg/día en sustitución de tamoxifeno.',
        is_correct: false,
        explanation: 'Raloxifeno no está indicado para el tratamiento adyuvante del cáncer de mama y comparte el mismo riesgo tromboembólico de los moduladores selectivos de receptores estrogénicos.',
        drugs_used: ['raloxifeno']
      },
      {
        letter: 'E',
        body: 'Omitir la terapia endocrina adyuvante y mantener observación clínica exclusiva.',
        is_correct: false,
        explanation: 'La paciente tiene un tumor altamente endocrinosensible con afectación ganglionar (pN1a), por lo que omitir la hormonoterapia eleva inaceptablemente el riesgo de recaída.',
        drugs_used: []
      }
    ]
  },

  // 10. 49209cac (orig d26c84b2) - rh-her2neg-temprano - Tier 1
  {
    oldId: '49209cac-1fa3-4688-8ae5-f4de4d0d6995',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 1,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Ribociclib adyuvante en cáncer de mama RH+/HER2− estadio II de alto riesgo en posmenopáusica',
    vignette: 'Mujer de 58 años, posmenopáusica, diagnosticada con carcinoma ductal invasivo de mama RH+/HER2− estadio IIB (RE 90%, RP 75%, HER2 0, Ki-67 24%). Se le realiza cirugía conservadora y vaciamiento axilar: pT2 pN1a (tumor de 3.0 cm, 2 de 10 ganglios con metástasis), completando quimioterapia adyuvante con taxanos y radioterapia. Es evaluada en un centro con acceso completo.',
    stem: 'Según los resultados del ensayo clínico fase 3 NATALEE, ¿cuál es la dosis y duración recomendada de ribociclib adyuvante combinado con un inhibidor de aromatasa no esteroideo?',
    rationale: 'En el ensayo clínico internacional fase 3 NATALEE, se evaluó ribociclib a una dosis de 400 mg por día durante 3 años (esquema de 3 semanas activo y 1 de descanso) más un inhibidor de aromatasa no esteroideo (letrozol 2.5 mg/día o anastrozol 1 mg/día por ≥ 5 años) en comparación con un inhibidor de aromatasa solo en pacientes con cáncer de mama temprano RH+/HER2− estadio II o III. En el análisis interino preplanificado, se demostró un beneficio estadísticamente significativo en supervivencia libre de enfermedad invasiva (IDFS), con una tasa de IDFS a 3 años del 90.4% con ribociclib más inhibidor de aromatasa frente al 87.1% con inhibidor de aromatasa solo (hazard ratio para enfermedad invasiva, recurrencia o muerte, 0.75; 95% confidence interval, 0.62 to 0.91; P = 0.003). La dosis de ribociclib adyuvante evaluada y establecida es de 400 mg/día (a diferencia de la dosis de 600 mg/día utilizada en cáncer metastásico), con una duración de 3 años.',
    guideline_ref: 'ESMO Early Breast Cancer 2024: Sec 4.2 / NCCN Breast Cancer v4.2026: BINV-11',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['NATALEE'],
    options: [
      {
        letter: 'A',
        body: 'Ribociclib oral a dosis de 400 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 3 años, combinado con letrozol o anastrozol.',
        is_correct: true,
        explanation: 'Es el esquema evaluado en NATALEE que demostró reducción significativa de recidiva (HR 0.75; P = 0.003) optimizando la seguridad con 400 mg/día por 3 años.',
        drugs_used: ['ribociclib', 'letrozol']
      },
      {
        letter: 'B',
        body: 'Ribociclib oral a dosis de 600 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 2 años.',
        is_correct: false,
        explanation: 'La dosis de 600 mg al día es la aprobada en cáncer metastásico; en adyuvancia se determinó una dosis menor de 400 mg durante 3 años para evitar toxicidad excesiva.',
        drugs_used: ['ribociclib', 'letrozol']
      },
      {
        letter: 'C',
        body: 'Abemaciclib oral 150 mg cada 12 horas en administración continua durante 3 años.',
        is_correct: false,
        explanation: 'En el ensayo monarchE, la duración aprobada de abemaciclib adyuvante es de 2 años continuos, no de 3 años.',
        drugs_used: ['abemaciclib', 'letrozol']
      },
      {
        letter: 'D',
        body: 'Palbociclib oral 125 mg al día (3 semanas de tratamiento y 1 semana de descanso) durante 2 años.',
        is_correct: false,
        explanation: 'Los ensayos clínicos adyuvantes con palbociclib (PALLAS y PENELOPE-B) no demostraron beneficio en IDFS y no sustentan su uso en adyuvancia.',
        drugs_used: ['palbociclib', 'letrozol']
      },
      {
        letter: 'E',
        body: 'Inhibidor de aromatasa en monoterapia oral durante 5 años sin adición de inhibidores de ciclo celular.',
        is_correct: false,
        explanation: 'Omitir ribociclib adyuvante en este estadio IIB con afectación ganglionar desaprovecha una reducción relativa del 25% en el riesgo de recurrencia invasiva.',
        drugs_used: ['letrozol']
      }
    ]
  },

  // 11. ba7439ec (orig eadbbe1d) - rh-her2neg-temprano - Tier 2
  {
    oldId: 'ba7439ec-71de-4b14-9c36-e1264295864c',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Omisión de quimioterapia adyuvante en posmenopáusica con afectación ganglionar y bajo índice de recurrencia en recursos limitados con pago parcial',
    vignette: 'Mujer de 61 años, posmenopáusica, operada de carcinoma ductal infiltrante de mama RH+/HER2− (RE 90%, RP 85%, HER2 1+, grado histológico 2). La estadificación patológica reporta pT1c pN1a (tumor de 1.8 cm, 1 ganglio centinela con macrometástasis de 3 ganglios resecados). La plataforma genómica Oncotype DX de 21 genes reporta un Recurrence Score (RS) de 16. Es evaluada en un centro con recursos limitados con pago parcial.',
    stem: 'Con base en la evidencia definitiva del ensayo clínico fase 3 RxPONDER, ¿cuál es la conducta adyuvante sistémica recomendada?',
    rationale: 'En el ensayo clínico fase 3 RxPONDER (SWOG S1007), entre mujeres posmenopáusicas con cáncer de mama temprano RH+/HER2−, 1 a 3 ganglios axilares positivos y un Recurrence Score de 25 o menor, la supervivencia libre de enfermedad invasiva a 5 años fue del 91.6% en el grupo que recibió quimioendocrinoterapia y del 91.9% en el grupo que recibió terapia endocrina sola, sin diferencia estadísticamente significativa (hazard ratio para enfermedad invasiva o muerte, 1.02; 95% confidence interval [CI], 0.82 to 1.26; P = 0.89). En cambio, en mujeres premenopáusicas sí se observó beneficio con quimioterapia. Por consiguiente, en esta paciente posmenopáusica de 61 años con RS 16 (≤ 25), la quimioterapia puede omitirse con seguridad, recomendándose terapia endocrina exclusiva con un inhibidor de aromatasa.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-10 / ESMO Early Breast Cancer 2024: Sec 4.1',
    molecular_subtypes: ['luminal_a'],
    trialAcronyms: ['RxPONDER'],
    options: [
      {
        letter: 'A',
        body: 'Terapia endocrina adyuvante en monoterapia con un inhibidor de aromatasa (letrozol 2.5 mg/día o anastrozol 1 mg/día) durante 5 a 10 años, omitiendo quimioterapia.',
        is_correct: true,
        explanation: 'En posmenopáusicas con 1 a 3 ganglios y RS ≤ 25, RxPONDER confirmó que la quimioterapia no aporta beneficio alguno (HR 1.02; P = 0.89), siendo adecuada la terapia endocrina sola.',
        drugs_used: ['letrozol']
      },
      {
        letter: 'B',
        body: 'Quimioterapia adyuvante con 4 ciclos de docetaxel y ciclofosfamida (TC) seguida de terapia endocrina.',
        is_correct: false,
        explanation: 'La quimioterapia citotóxica añade morbilidad y efectos adversos sin mejorar la supervivencia libre de enfermedad invasiva en posmenopáusicas con RS ≤ 25.',
        drugs_used: ['docetaxel', 'ciclofosfamida', 'letrozol']
      },
      {
        letter: 'C',
        body: 'Quimioterapia basada en antraciclinas y taxanos (AC-T) seguida de terapia endocrina.',
        is_correct: false,
        explanation: 'Esquema desproporcionado que expone a toxicidad hematológica y cardíaca sin sustento clínico frente a terapia endocrina sola.',
        drugs_used: ['doxorrubicina', 'ciclofosfamida', 'paclitaxel', 'letrozol']
      },
      {
        letter: 'D',
        body: 'Supresión ovárica con goserelina combinada con tamoxifeno durante 5 años.',
        is_correct: false,
        explanation: 'La paciente es posmenopáusica confirmada, por lo que la supresión ovárica no tiene indicación y los inhibidores de aromatasa son superiores a tamoxifeno.',
        drugs_used: ['goserelina', 'tamoxifeno']
      },
      {
        letter: 'E',
        body: 'Omitir tanto la quimioterapia como la terapia endocrina adyuvante y realizar solo seguimiento clínico.',
        is_correct: false,
        explanation: 'La terapia endocrina es indispensable para prevenir recurrencias a distancia en tumores luminales con compromiso ganglionar.',
        drugs_used: []
      }
    ]
  },

  // 12. 54dc31a1 (orig 4aedff40) - her2-metastasico - Tier 2
  {
    oldId: '54dc31a1-c651-4876-be30-b7d90ac7d18f',
    scenarioSlug: 'her2-metastasico',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Selección de segunda línea en carcinoma mamario HER2+ avanzado en recursos limitados con pago parcial',
    vignette: 'Mujer de 55 años, posmenopáusica, con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), con metástasis pulmonares y óseas. Recibió primera línea de tratamiento sistémico con docetaxel más trastuzumab, obteniendo respuesta parcial durante 11 meses. Actualmente presenta progresión de las lesiones pulmonares. Es atendida en un hospital con recursos limitados con pago parcial (sin cobertura para anticuerpos conjugados de alto costo). Mantiene ECOG 1 y FEVI del 56%.',
    stem: '¿Cuál es el tratamiento sistémico de segunda línea de elección disponible en este entorno asistencial?',
    rationale: 'En cáncer de mama metastásico HER2+ en un entorno de recursos limitados con pago parcial, donde los anticuerpos conjugados de alto costo (T-DXd y T-DM1) y tucatinib no están disponibles, la combinación oral de lapatinib (1250 mg/día) con capecitabina (2000 mg/m²/día, días 1 a 14 cada 21 días) representa la mejor alternativa terapéutica anti-HER2 aprobada y disponible. En el ensayo clínico de referencia de Geyer et al., la adición de lapatinib a capecitabina demostró una prolongación estadísticamente significativa en el tiempo hasta la progresión (hazard ratio, 0.49; P < 0.001) en comparación con capecitabina sola. En un entorno de acceso completo, la terapia estándar de segunda línea sería trastuzumab deruxtecan según DESTINY-Breast03.',
    guideline_ref: 'ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.3 / NCCN Breast Cancer v4.2026: BINV-18',
    molecular_subtypes: ['her2_enriquecido'],
    trialAcronyms: ['DESTINY-Breast03'],
    options: [
      {
        letter: 'A',
        body: 'Lapatinib oral (1250 mg/día continuo) combinado con capecitabina oral (2000 mg/m²/día, días 1 a 14 cada 21 días).',
        is_correct: true,
        explanation: 'Es el esquema anti-HER2 de segunda línea disponible en recursos limitados con pago parcial tras progresión a quimioterapia con trastuzumab.',
        drugs_used: ['lapatinib', 'capecitabina']
      },
      {
        letter: 'B',
        body: 'Trastuzumab emtansina (T-DM1) intravenoso a dosis de 3.6 mg/kg cada 3 semanas.',
        is_correct: false,
        explanation: 'T-DM1 es un anticuerpo conjugado de alto costo restringido al entorno de acceso completo, no disponible en este nivel asistencial.',
        drugs_used: ['trastuzumab emtansina']
      },
      {
        letter: 'C',
        body: 'Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 3 semanas.',
        is_correct: false,
        explanation: 'Es el estándar preferente de segunda línea en acceso completo según DESTINY-Breast03, pero no está disponible en recursos limitados con pago parcial.',
        drugs_used: ['trastuzumab deruxtecan']
      },
      {
        letter: 'D',
        body: 'Tucatinib oral combinado con trastuzumab y capecitabina.',
        is_correct: false,
        explanation: 'Tucatinib está clasificado exclusivamente para entornos de acceso completo según la tabla de recursos de OncoTrainer.',
        drugs_used: ['tucatinib', 'trastuzumab', 'capecitabina']
      },
      {
        letter: 'E',
        body: 'Continuar docetaxel más trastuzumab y adicionar pertuzumab.',
        is_correct: false,
        explanation: 'Docetaxel ya progresó y pertuzumab no está financiado en recursos limitados con pago parcial.',
        drugs_used: ['docetaxel', 'trastuzumab', 'pertuzumab']
      }
    ]
  },

  // 13. a083015b (orig 9030a20a) - her2-metastasico - Tier 3
  {
    oldId: 'a083015b-856b-45be-ad7f-890394d4b546',
    scenarioSlug: 'her2-metastasico',
    tier: 3,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Manejo de segunda línea tras progresión a primera línea anti-HER2 en recursos limitados',
    vignette: 'Mujer de 57 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), con metástasis óseas y hepáticas. Recibió primera línea de tratamiento con paclitaxel semanal más trastuzumab durante 10 meses con buena respuesta inicial. Presenta progresión radiológica hepática asintomática. Es atendida en un hospital público con recursos limitados (donde no se dispone de lapatinib, pertuzumab ni anticuerpos conjugados). Su FEVI es del 55% y su estado funcional es ECOG 1.',
    stem: '¿Cuál es la estrategia de tratamiento sistémico de segunda línea más apropiada y disponible en este entorno asistencial?',
    rationale: 'En un hospital con recursos limitados, donde no se dispone de lapatinib, tucatinib ni anticuerpos conjugados (T-DM1 o T-DXd), el principio oncológico fundamental en cáncer HER2+ avanzado consiste en mantener el bloqueo anti-HER2 con trastuzumab más allá de la progresión, cambiando el agente citotóxico acompañante a capecitabina oral (o vinorelbina intravenosa). En el ensayo pivotal de von Minckwitz et al. (TBP / GBG 26), la continuación de trastuzumab tras progresión previa combinada con capecitabina prolongó significativamente el tiempo hasta la progresión (hazard ratio, 0.69; P = 0.034) en comparación con capecitabina sola.',
    guideline_ref: 'ESMO Metastatic Breast Cancer 2024: Sec 3.3 / NCCN Breast Cancer v4.2026: BINV-18',
    molecular_subtypes: ['her2_enriquecido'],
    trialAcronyms: ['DESTINY-Breast03'],
    options: [
      {
        letter: 'A',
        body: 'Continuar bloqueo anti-HER2 con trastuzumab intravenoso asociado a cambio de quimioterapia a capecitabina oral (o vinorelbina).',
        is_correct: true,
        explanation: 'Mantener trastuzumab más allá de la progresión cambiando el citotóxico a capecitabina es la mejor opción demostrada y disponible en recursos limitados.',
        drugs_used: ['trastuzumab', 'capecitabina']
      },
      {
        letter: 'B',
        body: 'Lapatinib oral continuo combinado con capecitabina oral.',
        is_correct: false,
        explanation: 'Lapatinib no está disponible en la canasta básica de recursos limitados; requiere al menos recursos limitados con pago parcial.',
        drugs_used: ['lapatinib', 'capecitabina']
      },
      {
        letter: 'C',
        body: 'Trastuzumab emtansina (T-DM1) intravenoso en monoterapia cada 3 semanas.',
        is_correct: false,
        explanation: 'T-DM1 es un anticuerpo conjugado de alto costo restringido exclusivamente a entornos con acceso completo.',
        drugs_used: ['trastuzumab emtansina']
      },
      {
        letter: 'D',
        body: 'Tucatinib oral más trastuzumab y capecitabina.',
        is_correct: false,
        explanation: 'Tucatinib es una terapia dirigida reservada para acceso completo y no se encuentra disponible en recursos limitados.',
        drugs_used: ['tucatinib', 'trastuzumab', 'capecitabina']
      },
      {
        letter: 'E',
        body: 'Suspender definitivamente el tratamiento anti-HER2 y administrar doxorrubicina en monoterapia.',
        is_correct: false,
        explanation: 'Retirar el bloqueo anti-HER2 acelera la progresión tumoral y empeora el pronóstico frente a mantener trastuzumab.',
        drugs_used: ['doxorrubicina']
      }
    ]
  },

  // 14. 5196e9cc (orig fc91bca6) - her2-metastasico - Tier 2
  {
    oldId: '5196e9cc-62df-4fe9-aa66-f4fa59aeaabf',
    scenarioSlug: 'her2-metastasico',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Manejo de progresión sistémica en carcinoma mamario HER2+ avanzado en recursos limitados con pago parcial',
    vignette: 'Mujer de 51 años, premenopáusica, con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), ECOG 1. Recibió tratamiento sistémico de primera línea con docetaxel más trastuzumab durante 9 meses, logrando estabilización tumoral. En estudios tomográficos de reevaluación se confirma progresión tumoral con nuevas lesiones pulmonares bilaterales asintomáticas. Es atendida en un hospital con recursos limitados con pago parcial.',
    stem: '¿Cuál es la terapia sistémica subsecuente de elección disponible en este entorno asistencial?',
    rationale: 'En un entorno de recursos limitados con pago parcial, ante la progresión sistémica a primera línea con docetaxel y trastuzumab, la combinación de lapatinib oral (1250 mg/día) más capecitabina oral (2000 mg/m²/día, días 1 a 14 cada 21 días) es la mejor opción anti-HER2 disponible. En acceso completo, la terapia de elección con mayor nivel de evidencia es trastuzumab deruxtecan según el ensayo DESTINY-Breast03 (o combinaciones basadas en tucatinib como en HER2CLIMB), pero estos fármacos no están disponibles en este nivel de recursos.',
    guideline_ref: 'ESMO Clinical Practice Guideline Metastatic Breast Cancer 2024: Sec 3.3 / NCCN Breast Cancer v4.2026: BINV-18',
    molecular_subtypes: ['her2_enriquecido'],
    trialAcronyms: ['DESTINY-Breast03'],
    options: [
      {
        letter: 'A',
        body: 'Lapatinib oral (1250 mg/día) combinado con capecitabina oral (2000 mg/m²/día, días 1 a 14 cada 21 días).',
        is_correct: true,
        explanation: 'Es el régimen anti-HER2 estándar de segunda línea aprobado y financiable en recursos limitados con pago parcial.',
        drugs_used: ['lapatinib', 'capecitabina']
      },
      {
        letter: 'B',
        body: 'Tucatinib oral combinado con trastuzumab y capecitabina.',
        is_correct: false,
        explanation: 'Tucatinib es un inhibidor de tirosina quinasa de alto costo disponible exclusivamente en acceso completo.',
        drugs_used: ['tucatinib', 'trastuzumab', 'capecitabina']
      },
      {
        letter: 'C',
        body: 'Trastuzumab deruxtecan (T-DXd) intravenoso a dosis de 5.4 mg/kg cada 21 días.',
        is_correct: false,
        explanation: 'T-DXd es el estándar preferido en guías internacionales según DESTINY-Breast03 pero no está financiado en recursos limitados con pago parcial.',
        drugs_used: ['trastuzumab deruxtecan']
      },
      {
        letter: 'D',
        body: 'Pertuzumab más trastuzumab y paclitaxel.',
        is_correct: false,
        explanation: 'Pertuzumab no está disponible en este nivel de recursos y su indicación primaria es en primera línea.',
        drugs_used: ['pertuzumab', 'trastuzumab', 'paclitaxel']
      },
      {
        letter: 'E',
        body: 'Suspender la terapia anti-HER2 e iniciar monoterapia con doxorrubicina liposomal.',
        is_correct: false,
        explanation: 'La interrupción del bloqueo HER2 en pacientes con progresión tumoral empeora sensiblemente los desenlaces clínicos.',
        drugs_used: ['doxorrubicina']
      }
    ]
  },

  // 15. 50adf779 (orig 900e7a41) - her2-metastasico - Tier 2
  {
    oldId: '50adf779-c85c-437c-b8a0-7af207526175',
    scenarioSlug: 'her2-metastasico',
    tier: 2,
    difficulty: 3,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Manejo de metástasis cerebrales en cáncer de mama HER2+ en recursos limitados con pago parcial',
    vignette: 'Mujer de 53 años con carcinoma mamario metastásico HER2+ (IHC 3+, RE 0%, RP 0%), en segunda línea de tratamiento, quien consulta por cefalea leve. La resonancia magnética cerebral revela tres metástasis encefálicas intraparenquimatosas (la mayor de 1.4 cm) con mínimo edema perilesional y enfermedad extracraneal estable. Es atendida en un centro con recursos limitados con pago parcial. Mantiene ECOG 1.',
    stem: '¿Cuál es la estrategia terapéutica integral más apropiada y disponible en este entorno asistencial?',
    rationale: 'En metástasis cerebrales oligometastásicas (1 a 4 lesiones pequeñas) de cáncer de mama HER2+, el tratamiento local ablativo con radiocirugía estereotáctica (SRS) es la modalidad preferida para maximizar el control local preservando la función neurocognitiva, en combinación con terapia sistémica anti-HER2 disponible como lapatinib más capecitabina, régimen con penetración y actividad documentada en el sistema nervioso central. En un entorno de acceso completo, la terapia sistémica con mayor categoría de evidencia cerebral sería tucatinib más trastuzumab y capecitabina según el ensayo HER2CLIMB, pero tucatinib no está disponible en recursos limitados con pago parcial.',
    guideline_ref: 'ESMO Metastatic Breast Cancer 2024: Sec 3.4 / NCCN Breast Cancer v4.2026: BINV-18',
    molecular_subtypes: ['her2_enriquecido'],
    trialAcronyms: ['HER2CLIMB'],
    options: [
      {
        letter: 'A',
        body: 'Tratamiento ablativo local con radiocirugía estereotáctica (SRS) de las lesiones cerebrales, combinado con terapia sistémica anti-HER2 con lapatinib más capecitabina.',
        is_correct: true,
        explanation: 'SRS proporciona excelente control local con menor toxicidad neurocognitiva que la radioterapia holocraneal, y lapatinib más capecitabina ofrece actividad intracraneal disponible en este entorno.',
        drugs_used: ['lapatinib', 'capecitabina']
      },
      {
        letter: 'B',
        body: 'Tucatinib oral más trastuzumab y capecitabina difiriendo cualquier tratamiento de radioterapia local.',
        is_correct: false,
        explanation: 'Tucatinib demostró beneficio intracraneal en HER2CLIMB pero está disponible únicamente en acceso completo, no en este centro asistencial.',
        drugs_used: ['tucatinib', 'trastuzumab', 'capecitabina']
      },
      {
        letter: 'C',
        body: 'Radioterapia holocraneal de cerebro total exclusiva suspendiendo de forma definitiva el tratamiento anti-HER2.',
        is_correct: false,
        explanation: 'La radioterapia holocraneal asocia deterioro cognitivo innecesario en oligometástasis y la terapia anti-HER2 no debe suspenderse.',
        drugs_used: []
      },
      {
        letter: 'D',
        body: 'Trastuzumab deruxtecan (T-DXd) en monoterapia sin radioterapia local.',
        is_correct: false,
        explanation: 'T-DXd es un anticuerpo conjugado de alto costo restringido exclusivamente al entorno de acceso completo.',
        drugs_used: ['trastuzumab deruxtecan']
      },
      {
        letter: 'E',
        body: 'Quimioterapia sistémica con cisplatino más etopósido sin terapia anti-HER2.',
        is_correct: false,
        explanation: 'Carece de bloqueo biológico anti-HER2 dirigido y es francamente inferior en supervivencia y control intracraneal.',
        drugs_used: ['cisplatino', 'etoposido']
      }
    ]
  },

  // 16. 93e63682 (orig bdf226d4) - rh-her2neg-temprano - Tier 2
  {
    oldId: '93e63682-a87d-4130-be91-aee7d78c4ae7',
    scenarioSlug: 'rh-her2neg-temprano',
    tier: 2,
    difficulty: 2,
    competency: 'treatment_selection',
    kind: 'clinical_case',
    title: 'Hormonoterapia adyuvante intensificada con abemaciclib en cáncer de mama RH+/HER2− posmenopáusica de alto riesgo',
    vignette: 'Mujer de 60 años, posmenopáusica, diagnosticada con carcinoma mamario infiltrante RH+/HER2− de alto riesgo (RE 90%, RP 75%, HER2 0, Ki-67 25%, grado histológico 3). Se somete a mastectomía y vaciamiento axilar de entrada: pT2 pN2a (tumor de 3.5 cm, 5 de 14 ganglios comprometidos con macrometástasis). Completa quimioterapia adyuvante estándar con esquema de antraciclinas y taxanos (AC-paclitaxel) y radioterapia locorregional. Es evaluada en un centro con recursos limitados con pago parcial.',
    stem: 'Con base en los criterios de alto riesgo clínico-patológico del ensayo monarchE, ¿cuál es el esquema de hormonoterapia adyuvante de elección disponible en este entorno asistencial?',
    rationale: 'En el ensayo clínico fase 3 monarchE, pacientes con cáncer de mama temprano RH+/HER2− y alto riesgo clínico-patológico (definido como ≥ 4 ganglios positivos, o 1 a 3 ganglios con tumor ≥ 5 cm, grado 3 o Ki-67 ≥ 20%) fueron aleatorizadas a terapia endocrina estándar con o sin abemaciclib (150 mg dos veces al día por 2 años). En el análisis interino preplanificado, entre 5,637 pacientes aleatorizadas se registraron 323 eventos de IDFS. Abemaciclib más terapia endocrina demostró una superioridad significativa en supervivencia libre de enfermedad invasiva (P = .01; hazard ratio, 0.75; 95% CI, 0.60 to 0.93), con tasas a 2 años de 92.2% frente a 88.7%. En esta paciente posmenopáusica de 60 años con 5 ganglios positivos (pN2a), la asociación de abemaciclib por 2 años a un inhibidor de aromatasa (anastrozol o letrozol) constituye la pauta de intensificación indicada.',
    guideline_ref: 'NCCN Breast Cancer v4.2026: BINV-11 / ESMO Early Breast Cancer 2024: Sec 4.2',
    molecular_subtypes: ['luminal_b_her2neg'],
    trialAcronyms: ['monarchE'],
    options: [
      {
        letter: 'A',
        body: 'Inhibidor de aromatasa oral (anastrozol 1 mg/día o letrozol 2.5 mg/día) combinado con abemaciclib oral (150 mg cada 12 horas de forma continua durante 2 años).',
        is_correct: true,
        explanation: 'En pacientes posmenopáusicas con ≥ 4 ganglios positivos, la adición de abemaciclib por 2 años reduce significativamente el riesgo de recidiva invasiva (HR 0.75; P = .01).',
        drugs_used: ['anastrozol', 'abemaciclib']
      },
      {
        letter: 'B',
        body: 'Inhibidor de aromatasa oral en monoterapia durante 5 años sin adición de inhibidor de CDK4/6.',
        is_correct: false,
        explanation: 'La monoterapia endocrina resulta subóptima al prescindir de abemaciclib en una paciente de muy alto riesgo con 5 ganglios afectados.',
        drugs_used: ['anastrozol']
      },
      {
        letter: 'C',
        body: 'Supresión ovárica con análogo de GnRH (goserelina) más tamoxifeno y abemaciclib.',
        is_correct: false,
        explanation: 'La supresión ovárica carece por completo de indicación clínica en una mujer posmenopáusica confirmada de 60 años.',
        drugs_used: ['goserelina', 'tamoxifeno', 'abemaciclib']
      },
      {
        letter: 'D',
        body: 'Inhibidor de aromatasa combinado con ribociclib oral a 600 mg al día durante 2 años.',
        is_correct: false,
        explanation: 'La dosis de 600 mg al día corresponde a enfermedad metastásica y la duración evaluada en NATALEE fue de 3 años a 400 mg/día.',
        drugs_used: ['anastrozol', 'ribociclib']
      },
      {
        letter: 'E',
        body: 'Inhibidor de aromatasa combinado con trastuzumab deruxtecan adyuvante.',
        is_correct: false,
        explanation: 'Trastuzumab deruxtecan no tiene indicación adyuvante en carcinoma luminal y está reservado exclusivamente para acceso completo.',
        drugs_used: ['anastrozol', 'trastuzumab deruxtecan']
      }
    ]
  }
];

async function main() {
  const sb = createPipelineSupabaseClient();

  console.log(`Starting insertion and verification of the 16 regenerated pieces...`);

  // Load scenarios mapping
  const { data: scenarios } = await sb.from('scenarios').select('id, slug');
  const scenarioMap = new Map((scenarios || []).map(s => [s.slug, s.id]));

  // Load trials mapping
  const { data: trials } = await sb.from('trials').select('id, acronym');
  const trialMap = new Map((trials || []).map(t => [t.acronym, t.id]));

  const results: any[] = [];

  for (const spec of NEW_QUESTIONS) {
    const dbSlug = resolveDbScenarioSlug(spec.scenarioSlug);
    const scenarioId = scenarioMap.get(dbSlug);
    if (!scenarioId) {
      throw new Error(`Scenario not found: ${spec.scenarioSlug} (dbSlug: ${dbSlug})`);
    }

    // Get old question version
    const { data: oldQ, error: oldErr } = await sb
      .from('questions')
      .select('id, version, status')
      .eq('id', spec.oldId)
      .single();

    if (oldErr || !oldQ) {
      throw new Error(`Old question not found: ${spec.oldId} (${oldErr?.message})`);
    }

    const newVersion = oldQ.version + 1;

    // Check if new question already exists
    const { data: existingNewQ } = await sb
      .from('questions')
      .select('id, version, status')
      .eq('scenario_id', scenarioId)
      .eq('title', spec.title)
      .eq('version', newVersion)
      .maybeSingle();

    let newId: string;

    if (existingNewQ) {
      newId = existingNewQ.id;
      console.log(`\nReusing existing new version for [${spec.oldId.slice(0, 8)}] -> [${newId.slice(0, 8)}] (v${newVersion})...`);
    } else {
      newId = crypto.randomUUID();
      console.log(`\nInserting new version for [${spec.oldId.slice(0, 8)}] -> New ID [${newId.slice(0, 8)}] (v${newVersion})...`);

      // 1. Insert new question as draft_ai
      const { error: insQErr } = await sb.from('questions').insert({
        id: newId,
        scenario_id: scenarioId,
        tier: spec.tier,
        difficulty: spec.difficulty,
        competency: spec.competency,
        kind: spec.kind,
        title: spec.title,
        vignette: spec.vignette,
        stem: spec.stem,
        rationale: spec.rationale,
        guideline_ref: spec.guideline_ref,
        molecular_subtypes: spec.molecular_subtypes,
        version: newVersion,
        status: 'draft_ai'
      });

      if (insQErr) {
        throw new Error(`Failed to insert question: ${insQErr.message}`);
      }

      // 2. Insert options
      const optionsToInsert = spec.options.map(opt => ({
        question_id: newId,
        letter: opt.letter,
        body: opt.body,
        is_correct: opt.is_correct,
        explanation: opt.explanation
      }));

      const { error: insOptErr } = await sb.from('question_options').insert(optionsToInsert);
      if (insOptErr) {
        throw new Error(`Failed to insert options for ${newId}: ${insOptErr.message}`);
      }

      // 3. Link trials
      for (const acronym of spec.trialAcronyms) {
        const trialId = trialMap.get(acronym);
        if (trialId) {
          await sb.from('question_trials').insert({
            question_id: newId,
            trial_id: trialId
          });
        } else {
          console.warn(`Trial acronym not found in DB: ${acronym}`);
        }
      }
    }

    // 4. Supersede old question
    const { error: supErr } = await sb
      .from('questions')
      .update({
        status: 'superseded'
      })
      .eq('id', spec.oldId);

    if (supErr) {
      console.warn(`Failed to supersede ${spec.oldId}: ${supErr.message}`);
    }

    // 5. Run verifyDraftAi on this question
    console.log(`Running verifyDraftAi for ${newId.slice(0, 8)}...`);
    const verifyReport = await verifyDraftAi({ entityId: newId, maxRegenAttempts: 0 });
    const verifyRes = verifyReport.results.find(r => r.questionId === newId);

    console.log(`Verification result for ${newId.slice(0, 8)}: finalStatus=${verifyRes?.finalStatus}, blocks=${verifyRes?.blockFailures.length}, warnings=${verifyRes?.warnings.length}`);
    if (verifyRes && verifyRes.blockFailures.length > 0) {
      console.error(`BLOCK FAILURES on ${newId.slice(0, 8)}:`, verifyRes.blockFailures);
    }

    results.push({
      oldId: spec.oldId,
      newId,
      version: newVersion,
      finalStatus: verifyRes?.finalStatus,
      blockFailures: verifyRes?.blockFailures || [],
      warnings: verifyRes?.warnings || []
    });
  }

  console.log('\n======================================================');
  console.log('ALL 16 REGENERATIONS COMPLETED. SUMMARY:');
  for (const r of results) {
    console.log(`- [${r.newId.slice(0, 8)}] v${r.version} status: ${r.finalStatus} (blocks: ${r.blockFailures.length})`);
  }

  const allPassed = results.every(r => r.finalStatus === 'auto_verified' && r.blockFailures.length === 0);
  console.log(`\nAll 16 pieces reached 'auto_verified' with 0 block failures? ${allPassed ? 'YES' : 'NO'}`);
}

main().catch(err => {
  console.error('Fatal error applying regenerations:', err);
  process.exit(1);
});
