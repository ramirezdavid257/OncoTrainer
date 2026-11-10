/**
 * FIXTURE DE ALGORITMO CLÍNICO: HER2+ TEMPRANO (8 NODOS)
 * Datos de ejemplo para desarrollo y pruebas del renderizador de algoritmos (F5.2).
 * Marcado estrictamente como FIXTURE según regla de AGENTS.md.
 */

export interface AlgorithmNodeItem {
  id: string;
  scenario_id?: string;
  kind: 'start' | 'decision' | 'outcome';
  kicker?: string;
  title: string;
  detail?: string;
  tiers: number[];
  tier_note?: string;
  evidence_level?: string;
  sort?: number;
  chapter_id?: string;
}

export interface AlgorithmEdgeItem {
  id: string;
  from_node: string;
  to_node: string;
  label?: string;
  tone?: 'yes' | 'no' | 'neutral';
  sort?: number;
}

export const FIXTURE_HER2_TEMPRANO_NODES: AlgorithmNodeItem[] = [
  {
    id: 'node-1-diag',
    kind: 'start',
    kicker: 'Evaluación Inicial',
    title: 'Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)',
    detail: 'Confirmación histológica y determinación de receptores hormonales (RE/RP)',
    tiers: [1, 2, 3],
    sort: 1
  },
  {
    id: 'node-2-stage-dec',
    kind: 'decision',
    kicker: 'Criterio de Riesgo Anatómico',
    title: '¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar?',
    detail: 'Evaluación ecográfica axilar y marcaje de lecho tumoral',
    tiers: [1, 2, 3],
    sort: 2
  },
  {
    id: 'node-3-surgery',
    kind: 'outcome',
    kicker: 'Bajo Riesgo (cT1a-b cN0)',
    title: 'Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)',
    detail: 'Resección conservadora o radical con biopsia de ganglio centinela',
    tiers: [1, 2, 3],
    sort: 3
  },
  {
    id: 'node-4-apt',
    kind: 'outcome',
    kicker: 'Adyuvancia Desescalada',
    title: 'Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab 1 año',
    detail: 'Esquema APT (Tolleraney et al.): SLP a 7 años > 93% en tumores < 3 cm pN0',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados (Tier 3): consideración de duración 6 meses (PERSEPHONE) ante desabastecimiento crítico.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 4
  },
  {
    id: 'node-5-neoadj',
    kind: 'outcome',
    kicker: 'Tratamiento Neoadyuvante',
    title: 'Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos)',
    detail: 'Docetaxel + Carboplatino + Trastuzumab + Pertuzumab previo a cirugía',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados con pago parcial o limitados (Tier 2/3): quimioterapia + Trastuzumab biosimilar sin pertuzumab.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 5
  },
  {
    id: 'node-6-pcr-dec',
    kind: 'decision',
    kicker: 'Evaluación Patológica Posquirúrgica',
    title: '¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)?',
    detail: 'Análisis histopatológico de la pieza quirúrgica resecada',
    tiers: [1, 2, 3],
    sort: 6
  },
  {
    id: 'node-7-complete-trast',
    kind: 'outcome',
    kicker: 'Mantenimiento en pCR',
    title: 'Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año',
    detail: '14 ciclos restantes cada 3 semanas con monitoreo ecocardiográfico de FEVI',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados: Trastuzumab biosimilar en monoterapia por 1 año.',
    evidence_level: 'ESMO I, A',
    sort: 7
  },
  {
    id: 'node-8-katherine',
    kind: 'outcome',
    kicker: 'Enfermedad Residual Invasiva',
    title: 'Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos',
    detail: 'Ensayo KATHERINE: reducción del 50% en recurrencia invasiva (HR 0.50, IC95% 0.39–0.64)',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados con pago parcial o limitados (Tier 2/3): T-DM1 no disponible; continuar Trastuzumab hasta completar 1 año.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 8
  }
];

export const FIXTURE_HER2_TEMPRANO_EDGES: AlgorithmEdgeItem[] = [
  {
    id: 'edge-1-2',
    from_node: 'node-1-diag',
    to_node: 'node-2-stage-dec',
    tone: 'neutral',
    sort: 1
  },
  {
    id: 'edge-2-3',
    from_node: 'node-2-stage-dec',
    to_node: 'node-3-surgery',
    label: 'NO (cT1a-b cN0)',
    tone: 'no',
    sort: 2
  },
  {
    id: 'edge-3-4',
    from_node: 'node-3-surgery',
    to_node: 'node-4-apt',
    label: 'pT1b-c pN0 resecado',
    tone: 'yes',
    sort: 3
  },
  {
    id: 'edge-2-5',
    from_node: 'node-2-stage-dec',
    to_node: 'node-5-neoadj',
    label: 'SÍ (≥ cT2 o cN+)',
    tone: 'yes',
    sort: 4
  },
  {
    id: 'edge-5-6',
    from_node: 'node-5-neoadj',
    to_node: 'node-6-pcr-dec',
    label: 'Cirugía tras neoadyuvancia',
    tone: 'neutral',
    sort: 5
  },
  {
    id: 'edge-6-7',
    from_node: 'node-6-pcr-dec',
    to_node: 'node-7-complete-trast',
    label: 'SÍ (pCR: ypT0/is ypN0)',
    tone: 'yes',
    sort: 6
  },
  {
    id: 'edge-6-8',
    from_node: 'node-6-pcr-dec',
    to_node: 'node-8-katherine',
    label: 'NO (Residual: ypT+ o ypN+)',
    tone: 'no',
    sort: 7
  }
];


export const FIXTURE_RH_TEMPRANO_NODES: AlgorithmNodeItem[] = [
  {
    "id": "a38b0858-f722-4ce6-89f9-59d222b04724",
    "kind": "start",
    "kicker": "Evaluación Inicial",
    "title": "Confirmación Histológica y Estadificación: RH+/HER2− (RE y/o RP ≥ 1%, HER2 negativo)",
    "detail": "Determinación estandarizada de RE, RP, HER2 (IHC 0/1+ o 2+/ISH negativo) y Ki-67 en biopsia mamaria previa al tratamiento",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Aplica en todos los entornos: inmunohistoquímica (RE, RP, HER2, Ki-67) disponible en recursos limitados y recursos óptimos.",
    "evidence_level": "ESMO I, A / ASCO-CAP",
    "sort": 1
  },
  {
    "id": "8fe50178-5e1d-4f8f-9d7c-4abd6d91e881",
    "kind": "decision",
    "kicker": "Decisión Quirúrgica Inicial",
    "title": "¿Tumor resecable de muy bajo riesgo (pT1a-b pN0 ≤ 1 cm, G1-2) o tumor de mayor tamaño/ganglios positivos?",
    "detail": "La cirugía de entrada (lumpectomía/mastectomía + BSGC) define la patología definitiva para seleccionar la terapia sistémica adyuvante",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Estándar quirúrgico universal sin restricción por nivel de recursos asistenciales.",
    "evidence_level": "ESMO I, A",
    "sort": 2
  },
  {
    "id": "7a89d78c-6440-436f-89e6-662cbbfe52cd",
    "kind": "outcome",
    "kicker": "Muy Bajo Riesgo Clínico",
    "title": "Tumor pT1a-b pN0 de Muy Bajo Riesgo: Hormonoterapia Exclusiva × 5 Años",
    "detail": "En tumores pT1a-b pN0 grado 1-2, el beneficio absoluto de quimioterapia es despreciable; se indica terapia endocrina en monoterapia sin quimioterapia",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Aplica en ambos entornos: tamoxifeno e inhibidores de aromatasa disponibles en la canasta básica de recursos limitados y recursos óptimos.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 3
  },
  {
    "id": "d94449d7-4e49-4c98-b9c0-2ae949d58928",
    "kind": "decision",
    "kicker": "Estratificación Genómica vs Clínico-Patológica",
    "title": "¿Disponibilidad de plataforma multigénica (Oncotype DX) en pN0/pN1 o estratificación clínico-patológica?",
    "detail": "En pN0 o pN1 (1-3 ganglios): Oncotype DX guía el desescalamiento quimioterápico según TAILORx y RxPONDER",
    "tiers": [
      1,
      3
    ],
    "tier_note": "En recursos óptimos: Oncotype DX disponible para guiar la omisión de quimioterapia. En recursos limitados: plataformas moleculares no disponibles; la decisión de quimioterapia se basa en criterios clínico-patológicos convencionales (edad, tamaño tumoral, grado y Ki-67).",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 4
  },
  {
    "id": "47742ebd-8d81-49ad-bfd7-cbb2eaf61ff8",
    "kind": "outcome",
    "kicker": "Desescalamiento Quimioterápico",
    "title": "Desescalamiento: Terapia Endocrina Exclusiva (RS ≤ 25 en pN0 o Posmenopáusica pN1)",
    "detail": "Respaldado por TAILORx (RS 11-25 en pN0: HR 1.08) y RxPONDER (posmenopáusicas pN1 con RS 0-25: HR 1.02); o bajo riesgo clínico en recursos limitados",
    "tiers": [
      1,
      3
    ],
    "tier_note": "En recursos óptimos guiado por Oncotype DX (RS ≤ 25). En recursos limitados guiado por criterios clínico-patológicos de bajo riesgo (grado 1, Ki-67 bajo, tumor pequeño pN0).",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 5
  },
  {
    "id": "8c945312-8ccf-4b70-af4d-732bbac781b9",
    "kind": "outcome",
    "kicker": "Quimioterapia Adyuvante",
    "title": "Quimioterapia Adyuvante (Esquema Basado en Taxanos ± Antraciclinas)",
    "detail": "Esquemas como TC × 4 ciclos o AC seguido de paclitaxel semanal; indicado en RS > 25, premenopáusicas pN1 (RxPONDER: HR 0.60), pN2-3 (≥4 ganglios) o alto riesgo clínico en recursos limitados",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Aplica en ambos entornos: los fármacos de quimioterapia estándar (doxorrubicina, ciclofosfamida, paclitaxel, docetaxel) y G-CSF filgrastim están disponibles en recursos limitados y recursos óptimos.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 6
  },
  {
    "id": "df258693-ccaa-4d3e-90e6-0ec1d9af7d65",
    "kind": "decision",
    "kicker": "Eje Endocrino Fundamental",
    "title": "¿Estado menopáusico de la paciente: Posmenopáusica vs Premenopáusica?",
    "detail": "La fuente de estrógenos (ovárica vs conversión periférica por aromatasa) condiciona la selección del tratamiento endocrino de base",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Evaluación endocrina estándar aplicable en todos los entornos asistenciales.",
    "evidence_level": "ESMO I, A",
    "sort": 7
  },
  {
    "id": "fb0c3568-65e7-4504-8298-7e5c88d9915b",
    "kind": "outcome",
    "kicker": "Terapia Posmenopáusica Estándar",
    "title": "Posmenopáusicas: Inhibidor de Aromatasa × 5–10 Años + Ácido Zoledrónico Adyuvante",
    "detail": "Letrozol 2.5 mg/d o anastrozol 1 mg/d × 5-10 años (BIG 1-98, ATLAS) más ácido zoledrónico 4 mg IV c/6 meses × 3 años para reducir metástasis óseas (EBCTCG: RR 0.72)",
    "tiers": [
      1,
      3
    ],
    "tier_note": "En recursos limitados y recursos óptimos: letrozol, anastrozol, tamoxifeno y ácido zoledrónico están disponibles en la canasta básica.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 8
  },
  {
    "id": "d5eaa538-01b4-409b-beba-8129b552fa46",
    "kind": "decision",
    "kicker": "Estratificación en Premenopáusicas",
    "title": "¿Riesgo Intermedio/Alto en Premenopáusicas (pN+, Quimio Previa, < 35–40 Años)?",
    "detail": "Criterios de indicación de supresión de la función ovárica (OFS) según los resultados de los ensayos SOFT y TEXT",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Aplica en todos los entornos para definir si se añade supresión ovárica al tamoxifeno o al inhibidor de aromatasa.",
    "evidence_level": "ESMO I, A",
    "sort": 9
  },
  {
    "id": "d17f22c1-101f-4780-8ea6-df9f03864039",
    "kind": "outcome",
    "kicker": "Bajo Riesgo Premenopáusico",
    "title": "Premenopáusicas de Bajo Riesgo: Tamoxifeno Monoterapia × 5 Años",
    "detail": "Tamoxifeno 20 mg/día vía oral sin supresión ovárica; reservado para tumores pequeños pN0 que no requirieron quimioterapia",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Aplica en ambos entornos: tamoxifeno disponible en recursos limitados y recursos óptimos.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 10
  },
  {
    "id": "bba16123-11dd-458d-b8c0-c171b37debd6",
    "kind": "outcome",
    "kicker": "Supresión Ovárica Combinada",
    "title": "Premenopáusicas de Riesgo: Supresión Ovárica (OFS) + Exemestano o Tamoxifeno × 5 Años",
    "detail": "OFS (análogo de GnRH u ooforectomía) + exemestano 25 mg/d o tamoxifeno 20 mg/d × 5 años (SOFT/TEXT: HR 0.72 para DFS con exemestano + OFS vs tamoxifeno + OFS)",
    "tiers": [
      1,
      3
    ],
    "tier_note": "En recursos limitados y recursos óptimos: agonistas de GnRH (goserelina, leuprolida) u ooforectomía quirúrgica y tamoxifeno/exemestano están disponibles en la canasta básica.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 11
  },
  {
    "id": "0993a197-9dfd-4ad1-ae48-7ee6d6fa3541",
    "kind": "decision",
    "kicker": "Criterios de Intensificación Biológica",
    "title": "¿Alto Riesgo Clínico-Patológico para Inhibidor de CDK4/6 (monarchE / NATALEE)?",
    "detail": "Criterios monarchE (≥4 ganglios positivos, o 1-3 ganglios con tumor ≥5 cm, G3 o Ki-67 ≥20%) o NATALEE (Estadio anatómico II o III)",
    "tiers": [
      1,
      3
    ],
    "tier_note": "En recursos óptimos: evaluación para adición de CDK4/6 adyuvante. En recursos limitados: los inhibidores de CDK4/6 no están disponibles; la paciente continúa con hormonoterapia estándar optimizada.",
    "evidence_level": "ESMO I, A",
    "sort": 12
  },
  {
    "id": "f0e8ee2f-3fda-490f-adbc-f35db80dcfdf",
    "kind": "outcome",
    "kicker": "Inhibidor de CDK4/6 Adyuvante",
    "title": "Inhibidor de CDK4/6 Adyuvante: Abemaciclib × 2 Años o Ribociclib × 3 Años + Terapia Endocrina",
    "detail": "Abemaciclib 150 mg c/12h × 2 años (monarchE: 2y IDFS 92.2% vs 88.7%, HR 0.75, P=0.01) o Ribociclib 400 mg/d 3 sem sí / 1 sem no × 3 años (NATALEE: 3y IDFS 90.4% vs 87.1%, HR 0.75, P=0.003)",
    "tiers": [
      1
    ],
    "tier_note": "Disponible exclusivamente en recursos óptimos: abemaciclib por 2 años (monarchE) o ribociclib por 3 años (NATALEE). En recursos limitados: los inhibidores de CDK4/6 no están cubiertos; se optimiza la terapia endocrina (IA + OFS) por 5 a 10 años como mejor alternativa disponible.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 13
  },
  {
    "id": "ddc8b8ec-5525-4c6a-99a1-91c36312ca52",
    "kind": "decision",
    "kicker": "Testeo Genético Germinal",
    "title": "¿Mutación Germinal Patogénica en BRCA1/2 de Alto Riesgo (Criterios OlympiA)?",
    "detail": "Pacientes con mutación patogénica en BRCA1 o BRCA2 y alto riesgo (≥ 4 ganglios o residual tras neoadyuvancia con CPS+EG ≥ 3)",
    "tiers": [
      1,
      3
    ],
    "tier_note": "En recursos óptimos: secuenciación germinal de BRCA1/2 indicada para evaluar olaparib. En recursos limitados: prueba germinal no disponible de rutina en canasta básica; si no se dispone del test genético, no se prescribe olaparib.",
    "evidence_level": "ESMO I, A",
    "sort": 14
  },
  {
    "id": "62ce7066-1dd9-4592-89f0-0d2d0d4c92bc",
    "kind": "outcome",
    "kicker": "Inhibidor de PARP Adyuvante",
    "title": "Olaparib Adyuvante 300 mg c/12h × 1 Año",
    "detail": "Olaparib 300 mg vía oral cada 12 horas por 1 año en portadoras de mutación patogénica en BRCA1/2 (OlympiA: 3y IDFS 85.9% vs 77.1%, HR 0.58, P<0.001)",
    "tiers": [
      1
    ],
    "tier_note": "Disponible exclusivamente en recursos óptimos: olaparib oral por 1 año en portadoras de mutación patogénica en BRCA1/2 de alto riesgo. En recursos limitados: olaparib no está disponible en la canasta básica pública.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 15
  },
  {
    "id": "96784155-d5a7-4717-bfe7-856e8f8723f5",
    "kind": "outcome",
    "kicker": "Consolidación Terapéutica",
    "title": "Consolidación y Adherencia a Terapia Endocrina Adyuvante (5 a 10 Años)",
    "detail": "Continuar terapia endocrina adyuvante completando un mínimo de 5 años y extendiendo hasta 10 años en alto riesgo (ATLAS), con seguimiento clínico y densitometría ósea",
    "tiers": [
      1,
      3
    ],
    "tier_note": "Aplica en todos los entornos: tamoxifeno o inhibidores de aromatasa continuados por 5 a 10 años según riesgo de recidiva tardía.",
    "evidence_level": "ESMO I, A / NCCN 1",
    "sort": 16
  }
];

export const FIXTURE_RH_TEMPRANO_EDGES: AlgorithmEdgeItem[] = [
  {
    "id": "ba88d8ae-6e1d-4aac-ab53-70d7a2d8eedb",
    "from_node": "a38b0858-f722-4ce6-89f9-59d222b04724",
    "to_node": "8fe50178-5e1d-4f8f-9d7c-4abd6d91e881",
    "label": "(flujo directo)",
    "tone": "neutral",
    "sort": 1
  },
  {
    "id": "2df2e50a-051b-4426-876c-0bc7bf381a2a",
    "from_node": "8fe50178-5e1d-4f8f-9d7c-4abd6d91e881",
    "to_node": "7a89d78c-6440-436f-89e6-662cbbfe52cd",
    "label": "pT1a-b pN0 (≤ 1 cm) G1-2",
    "tone": "neutral",
    "sort": 2
  },
  {
    "id": "6379aeee-3847-4d3a-b2ef-5c7240e2d654",
    "from_node": "8fe50178-5e1d-4f8f-9d7c-4abd6d91e881",
    "to_node": "d94449d7-4e49-4c98-b9c0-2ae949d58928",
    "label": "≥ pT1c o pN+ axilar",
    "tone": "yes",
    "sort": 3
  },
  {
    "id": "6d35d3ed-f2d9-4938-acfa-3ef2a338d469",
    "from_node": "d94449d7-4e49-4c98-b9c0-2ae949d58928",
    "to_node": "47742ebd-8d81-49ad-bfd7-cbb2eaf61ff8",
    "label": "RS ≤ 25 (o bajo riesgo clínico)",
    "tone": "yes",
    "sort": 4
  },
  {
    "id": "eb6ed1bf-666a-43a6-820d-acda0a23bf80",
    "from_node": "d94449d7-4e49-4c98-b9c0-2ae949d58928",
    "to_node": "8c945312-8ccf-4b70-af4d-732bbac781b9",
    "label": "RS > 25 (o pN2-3 / alto riesgo clínico / premenopáusica pN1)",
    "tone": "no",
    "sort": 5
  },
  {
    "id": "99672111-0e29-49bc-9ecf-be09bf6dd6eb",
    "from_node": "7a89d78c-6440-436f-89e6-662cbbfe52cd",
    "to_node": "df258693-ccaa-4d3e-90e6-0ec1d9af7d65",
    "label": "Iniciar terapia endocrina",
    "tone": "neutral",
    "sort": 6
  },
  {
    "id": "b994819b-59a9-4684-83aa-2130f273270f",
    "from_node": "47742ebd-8d81-49ad-bfd7-cbb2eaf61ff8",
    "to_node": "df258693-ccaa-4d3e-90e6-0ec1d9af7d65",
    "label": "Iniciar terapia endocrina",
    "tone": "neutral",
    "sort": 7
  },
  {
    "id": "1f1b1c21-6bba-4c6a-bc2e-5feaa42f5fcd",
    "from_node": "8c945312-8ccf-4b70-af4d-732bbac781b9",
    "to_node": "df258693-ccaa-4d3e-90e6-0ec1d9af7d65",
    "label": "Tras finalizar quimioterapia",
    "tone": "neutral",
    "sort": 8
  },
  {
    "id": "d2df2ba5-28d0-4f17-a690-26fe42866f75",
    "from_node": "df258693-ccaa-4d3e-90e6-0ec1d9af7d65",
    "to_node": "fb0c3568-65e7-4504-8298-7e5c88d9915b",
    "label": "Posmenopáusica",
    "tone": "neutral",
    "sort": 9
  },
  {
    "id": "5be55237-081c-4d19-8e48-15a942068e71",
    "from_node": "df258693-ccaa-4d3e-90e6-0ec1d9af7d65",
    "to_node": "d5eaa538-01b4-409b-beba-8129b552fa46",
    "label": "Premenopáusica",
    "tone": "neutral",
    "sort": 10
  },
  {
    "id": "1f0ce05f-8eed-48b4-b04e-a79dcd784c62",
    "from_node": "d5eaa538-01b4-409b-beba-8129b552fa46",
    "to_node": "d17f22c1-101f-4780-8ea6-df9f03864039",
    "label": "Bajo riesgo (pT1 pN0, sin quimioterapia)",
    "tone": "neutral",
    "sort": 11
  },
  {
    "id": "2d9c0e0f-c195-4c5f-a6c2-86815646af53",
    "from_node": "d5eaa538-01b4-409b-beba-8129b552fa46",
    "to_node": "bba16123-11dd-458d-b8c0-c171b37debd6",
    "label": "Riesgo intermedio/alto (pN+, quimio previa, < 35-40 a)",
    "tone": "yes",
    "sort": 12
  },
  {
    "id": "285e54a2-8990-479b-a855-a1d720cb231b",
    "from_node": "d17f22c1-101f-4780-8ea6-df9f03864039",
    "to_node": "96784155-d5a7-4717-bfe7-856e8f8723f5",
    "label": "Completar tamoxifeno 5 años",
    "tone": "neutral",
    "sort": 13
  },
  {
    "id": "be2c291c-5024-4a84-a601-37b25a26ac85",
    "from_node": "fb0c3568-65e7-4504-8298-7e5c88d9915b",
    "to_node": "0993a197-9dfd-4ad1-ae48-7ee6d6fa3541",
    "label": "Evaluar intensificación",
    "tone": "neutral",
    "sort": 14
  },
  {
    "id": "8f3121ff-3ab6-404a-93e4-0dbff689847f",
    "from_node": "bba16123-11dd-458d-b8c0-c171b37debd6",
    "to_node": "0993a197-9dfd-4ad1-ae48-7ee6d6fa3541",
    "label": "Evaluar intensificación",
    "tone": "neutral",
    "sort": 15
  },
  {
    "id": "7a52f8cd-a30b-48a2-ace0-90695797c843",
    "from_node": "0993a197-9dfd-4ad1-ae48-7ee6d6fa3541",
    "to_node": "f0e8ee2f-3fda-490f-adbc-f35db80dcfdf",
    "label": "SÍ: Criterios monarchE o NATALEE",
    "tone": "yes",
    "sort": 16
  },
  {
    "id": "68f206b6-8a61-471c-82de-0e665c958b16",
    "from_node": "0993a197-9dfd-4ad1-ae48-7ee6d6fa3541",
    "to_node": "ddc8b8ec-5525-4c6a-99a1-91c36312ca52",
    "label": "NO alto riesgo o Recursos limitados",
    "tone": "no",
    "sort": 17
  },
  {
    "id": "e9010edd-9b98-4349-8681-20b5b1e36820",
    "from_node": "f0e8ee2f-3fda-490f-adbc-f35db80dcfdf",
    "to_node": "ddc8b8ec-5525-4c6a-99a1-91c36312ca52",
    "label": "Evaluar mutación germinal",
    "tone": "neutral",
    "sort": 18
  },
  {
    "id": "2bf0e20f-ea9c-4d69-8762-1e974b622749",
    "from_node": "ddc8b8ec-5525-4c6a-99a1-91c36312ca52",
    "to_node": "62ce7066-1dd9-4592-89f0-0d2d0d4c92bc",
    "label": "SÍ: Mutación patogénica gBRCA1/2",
    "tone": "yes",
    "sort": 19
  },
  {
    "id": "7dc470da-2c8c-4943-a05e-602b8a1fe126",
    "from_node": "ddc8b8ec-5525-4c6a-99a1-91c36312ca52",
    "to_node": "96784155-d5a7-4717-bfe7-856e8f8723f5",
    "label": "NO mutación o prueba no disponible",
    "tone": "no",
    "sort": 20
  },
  {
    "id": "fa2f0de4-01c3-484f-9b9e-888fcdc16c55",
    "from_node": "62ce7066-1dd9-4592-89f0-0d2d0d4c92bc",
    "to_node": "96784155-d5a7-4717-bfe7-856e8f8723f5",
    "label": "Al completar 1 año de olaparib",
    "tone": "neutral",
    "sort": 21
  }
];
