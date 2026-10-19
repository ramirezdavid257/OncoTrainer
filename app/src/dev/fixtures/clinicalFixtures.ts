/**
 * DATOS DE EJEMPLO (FIXTURE)
 * Estos datos se utilizan exclusivamente en entornos de desarrollo y pruebas (/dev/kit).
 * NO son contenido clínico validado por el Comité Editorial ni publicado en base de datos.
 */

export interface TrialFixture {
  name: string;
  year: string;
  title: string;
  design: string;
  longDesign: string;
  endpoint: string;
  secondaryEndpoint: string;
  hr: string;
  ci: string;
  citation: string;
  doi: string;
}

export const FIXTURE_CLEOPATRA: TrialFixture = {
  name: 'CLEOPATRA',
  year: '2015',
  title: 'Docetaxel + Trastuzumab + Pertuzumab en Cáncer de Mama Metastásico HER2+',
  design: 'Fase III · Doble ciego',
  longDesign: 'Ensayo Clínico Fase III Multicéntrico, Aleatorizado, Doble Ciego, Controlado con Placebo',
  endpoint: 'Supervivencia Libre de Progresión (SLP)', // Objetivo primario corregido
  secondaryEndpoint: 'Supervivencia Global (SG)',
  hr: '0.62', // HR para SLP en análisis primario (SG: HR 0.68)
  ci: '0.51–0.75',
  citation: 'Swain SM, Baselga J, Kim SB, et al. N Engl J Med 2015; 372:724-734.',
  doi: '10.1056/NEJMoa1413513'
};

export interface QuestionOptionFixture {
  letter: string;
  text: string;
  isCorrect: boolean;
  feedbackText?: string;
}

export const FIXTURE_CASE_OPTIONS: QuestionOptionFixture[] = [
  {
    letter: 'A',
    text: 'Trastuzumab + Emtansina (T-DM1) en monoterapia',
    isCorrect: false
  },
  {
    letter: 'B',
    text: 'Docetaxel + Trastuzumab + Pertuzumab (Esquema CLEOPATRA)',
    isCorrect: true,
    feedbackText: 'Opción preferida: Categoría 1 NCCN y ESMO MCBS 4.'
  },
  {
    letter: 'C',
    text: 'Paclitaxel semanal + Carboplatino sin terapia anti-HER2',
    isCorrect: false
  },
  {
    letter: 'D',
    text: 'Inhibidor de aromatasa en monoterapia',
    isCorrect: false
  }
];

export const FIXTURE_FEEDBACK = {
  correct: {
    verdict: 'Conducta Correcta',
    xp: 15, // Caso correcto = +15 XP (alineado con RPC de gamificación)
    guideline: 'NCCN Cáncer de Mama v2.2024 (Categoría 1) / ESMO MCBS 4',
    rationale:
      'El régimen de triplete con Docetaxel, Trastuzumab y Pertuzumab demostró una prolongación estadísticamente significativa de la supervivencia libre de progresión (SLP: HR 0.62) y de la supervivencia global (SG: HR 0.68; mediana 56.5 vs 40.8 meses) en pacientes con carcinoma mamario metastásico HER2 positivo no tratado previamente.',
    evidence: [{ label: 'CLEOPATRA (NEJM 2015)', href: 'https://doi.org/10.1056/NEJMoa1413513' }]
  },
  suboptimal: {
    verdict: 'Conducta Subóptima',
    guideline: 'ESMO Clinical Practice Guidelines',
    rationale:
      'Omitir el bloqueo dual anti-HER2 en primera línea compromete el beneficio en SLP y sobrevida global demostrado en CLEOPATRA, salvo contraindicación formal por fracción de eyección del ventrículo izquierdo (FEVI) menor a 50%.'
  }
};

export const FIXTURE_XP_VALUES = {
  caseCorrect: 15,      // +15 XP por caso clínico correcto
  chapterComplete: 30,  // +30 XP por completar capítulo de la Ruta
  flashcardReview: 2    // +2 XP por revisión de flashcard
};

export const FIXTURE_FLASHCARD = {
  category: 'Mama HER2+ • Toxicidad',
  cardId: 'FC-102',
  question: '¿Cuál es el criterio clínico para suspender temporalmente el tratamiento con Trastuzumab por toxicidad cardíaca?',
  answer: 'Se suspende si la FEVI cae ≥ 16% respecto al basal, o cae por debajo del límite institucional Y ≥ 10% respecto al basal.',
  detail: 'Reevaluar con ecocardiograma a las 4 semanas. Suspender definitivamente si no hay recuperación en 8 semanas.',
  intervals: { again: '10m', hard: '1d', good: '3d', easy: '7d' },
  xp: 2
};

export const FIXTURE_DRUG_MONOGRAPH = {
  name: 'Trastuzumab',
  family: 'Anticuerpo anti-HER2',
  tier: 1 as const,
  mechanism:
    'Anticuerpo monoclonal humanizado IgG1 dirigido contra el dominio extracelular IV del receptor HER2 (ERBB2). Inhibe la proliferación celular dependiente de MAPK y PI3K/Akt y media citotoxicidad celular dependiente de anticuerpos (ADCC).',
  standardDose:
    'Carga: 8 mg/kg IV en 90 min. Mantenimiento: 6 mg/kg cada 3 semanas en 30 min.'
};
