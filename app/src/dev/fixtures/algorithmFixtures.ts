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
