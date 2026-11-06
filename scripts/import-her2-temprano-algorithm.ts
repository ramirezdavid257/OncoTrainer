import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const SCENARIO_ID = '2fd6062b-21fa-47a2-8d67-6ebdd90d2f20'; // her2-temprano

// Definición de UUIDs fijos y reproducibles para el grafo de her2-temprano
export const NODE_IDS = {
  NODE_1_DIAG: 'a1000001-0000-4000-8000-000000000001',
  NODE_2_STAGE: 'a1000001-0000-4000-8000-000000000002',
  NODE_3_SURGERY: 'a1000001-0000-4000-8000-000000000003',
  NODE_4_APT: 'a1000001-0000-4000-8000-000000000004',
  NODE_5_NEOADJ: 'a1000001-0000-4000-8000-000000000005',
  NODE_6_PCR: 'a1000001-0000-4000-8000-000000000006',
  NODE_7_COMPLETE: 'a1000001-0000-4000-8000-000000000007',
  NODE_8_KATHERINE: 'a1000001-0000-4000-8000-000000000008',
  NODE_9_RESIDUAL_DECISION: 'a1000001-0000-4000-8000-000000000009',
  NODE_10_TDXD: 'a1000001-0000-4000-8000-000000000010',
  NODE_11_SURG_PT1A: 'a1000001-0000-4000-8000-000000000011',
  NODE_12_SURG_HIGH_RISK: 'a1000001-0000-4000-8000-000000000012',
  NODE_13_ENDOCRINE_NERATINIB: 'a1000001-0000-4000-8000-000000000013'
};

export const CHAPTER_IDS = {
  CAP_1: 'f7b5ff01-1ccc-4b92-a11c-b9486ccf6fdf',
  CAP_2: '940267bf-903a-4f3f-8ed1-74124ca7d419',
  CAP_3: 'b5b3275a-42a7-48b1-89b9-284491af9f80',
  CAP_4: '4c91ac67-4b78-41ee-963c-f5bb973a593d',
  CAP_5: 'b6797d9e-1ed8-4811-ad6f-2ce4e98a19ce'
};

export const REAL_HER2_NODES = [
  {
    id: NODE_IDS.NODE_1_DIAG,
    scenario_id: SCENARIO_ID,
    kind: 'start',
    kicker: 'Evaluación Inicial',
    title: 'Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)',
    detail: 'Confirmación histológica y determinación de receptores hormonales (RE/RP) y Ki-67',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados: pruebas ISH/FISH no disponibles de rutina; el diagnóstico se fundamenta en IHC 3+ estandarizada (consenso ASCO/CAP). En casos con IHC 2+ (indeterminado) sin acceso a ISH, la muestra no se clasifica como HER2+ y debe referirse a un centro con ISH o manejarse como HER2-negativo según guías clínicas.',
    evidence_level: 'ESMO I, A / ASCO-CAP',
    sort: 1,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_2_STAGE,
    scenario_id: SCENARIO_ID,
    kind: 'decision',
    kicker: 'Criterio de Riesgo Anatómico',
    title: '¿Estadio clínico inicial ≥ cT2 (≥ 2.0 cm) o cN+ axilar?',
    detail: 'Evaluación ecográfica axilar rigurosa y marcaje radiológico obligatorio con clip del lecho tumoral',
    tiers: [1, 2, 3],
    tier_note: 'Aplica en todos los entornos: la estadificación clínica define la bifurcación inicial. En tumores cT1c cN0 (1.1 a 2.0 cm), la neoadyuvancia con quimioterapia + anti-HER2 es una opción aceptada y recomendada si se desea evaluar respuesta in vivo o facilitar cirugía conservadora.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 2,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_3_SURGERY,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Tumores cT1 cN0',
    title: 'Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)',
    detail: 'Resección conservadora o radical con biopsia de ganglio centinela para patología definitiva',
    tiers: [1, 2, 3],
    tier_note: 'Estándar quirúrgico universal sin restricción por nivel de recursos asistenciales.',
    evidence_level: 'ESMO I, A',
    sort: 3,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_4_APT,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Adyuvancia Desescalada',
    title: 'Paclitaxel Semanal + Trastuzumab × 12 sem -> Trastuzumab hasta 1 año',
    detail: 'Esquema APT (Tolaney et al.): SLP a 7 años > 93% en tumores < 3 cm pN0 sin toxicidad por antraciclinas',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados: si ocurre desabastecimiento crítico o toxicidad cardíaca, considerar esquema abreviado a 6 meses según PERSEPHONE.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 4,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_11_SURG_PT1A,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Bajo Riesgo Absoluto',
    title: 'Considerar Trastuzumab ± Paclitaxel o Seguimiento Clínico Exclusivo',
    detail: 'En pT1a pN0 (≤ 0.5 cm), el riesgo de recurrencia es muy bajo; individualizar según comorbilidades',
    tiers: [1, 2, 3],
    tier_note: 'En tumores pT1a pN0 (≤ 0.5 cm), el beneficio absoluto de la terapia sistémica adyuvante anti-HER2 es reducido; NCCN y ESMO recomiendan considerar omisión de quimioterapia o seguimiento tras discusión multidisciplinaria.',
    evidence_level: 'ESMO II, B / NCCN 2A',
    sort: 5,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_12_SURG_HIGH_RISK,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Riesgo Mayor Inesperado',
    title: 'Quimioterapia Adyuvante (AC-TH o TCH) + Trastuzumab hasta 1 Año',
    detail: 'En hallazgo de pN+ o pT2+ en la pieza quirúrgica: adyuvancia estándar con antraciclinas/taxanos',
    tiers: [1, 2, 3],
    tier_note: 'En Acceso completo: si se documenta compromiso ganglionar axilar (pN+), añadir Pertuzumab adyuvante por 1 año según el ensayo APHINITY. En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible; continuar con Trastuzumab en monoterapia.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 6,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_5_NEOADJ,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Tratamiento Neoadyuvante',
    title: 'Quimioterapia Sistémica + Doble Bloqueo Anti-HER2 (TCHP × 6 ciclos)',
    detail: 'Docetaxel + Carboplatino + Trastuzumab + Pertuzumab previo a la intervención quirúrgica',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados con pago parcial o limitados: Pertuzumab no está disponible. Administrar quimioterapia basada en taxanos + Trastuzumab biosimilar sin pertuzumab (ej. AC-TH o TCbH).',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 7,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_6_PCR,
    scenario_id: SCENARIO_ID,
    kind: 'decision',
    kicker: 'Evaluación Patológica Posquirúrgica',
    title: '¿Respuesta Patológica Completa (pCR: ypT0/is ypN0)?',
    detail: 'Análisis histopatológico con lecho marcado; cuantificación de enfermedad residual según RCB',
    tiers: [1, 2, 3],
    tier_note: 'Evaluación patológica estándar aplicable en todos los entornos asistenciales.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 8,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_7_COMPLETE,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Mantenimiento en pCR',
    title: 'Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año',
    detail: 'Completar 1 año de anti-HER2 total con ecocardiograma de control cada 3 meses',
    tiers: [1, 2, 3],
    tier_note: 'Pertuzumab se continúa adyuvante hasta completar 1 año exclusivamente si había compromiso ganglionar al diagnóstico (cN+ inicial, según APHINITY) y en Acceso completo. En cN0 o en Recursos limitados con pago parcial o limitados: Trastuzumab biosimilar en monoterapia.',
    evidence_level: 'ESMO I, A',
    sort: 9,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_9_RESIDUAL_DECISION,
    scenario_id: SCENARIO_ID,
    kind: 'decision',
    kicker: 'Estratificación de Residual',
    title: '¿Residual Invasivo de Alto Riesgo (ypN+ o inoperable inicial cT4 / cN2-3)?',
    detail: 'Criterios de elegibilidad diferencial entre DESTINY-Breast05 vs KATHERINE',
    tiers: [1, 2, 3],
    tier_note: 'En Acceso completo, la presencia de ganglios positivos residuales (ypN+) o tumor primario localmente avanzado inoperable inicial define indicación de T-DXd sobre T-DM1.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 10,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_10_TDXD,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Residual de Alto Riesgo (DESTINY-Breast05)',
    title: 'Trastuzumab Deruxtecan (T-DXd) 5.4 mg/kg IV cada 3 semanas × 14 ciclos',
    detail: 'Demostró superioridad en supervivencia libre de enfermedad invasiva frente a T-DM1 en residual de alto riesgo',
    tiers: [1, 2, 3],
    tier_note: 'En Acceso completo: T-DXd 5.4 mg/kg cada 3 semanas × 14 ciclos según DESTINY-Breast05. En Recursos limitados con pago parcial o limitados: Los anticuerpos conjugados no están disponibles; continuar Trastuzumab (biosimilar) en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DXd).',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 11,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_8_KATHERINE,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Residual Invasivo Estándar (KATHERINE)',
    title: 'Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos',
    detail: 'Ensayo KATHERINE: reducción del 50% en recurrencia invasiva (HR 0.50, IC95% 0.39–0.64; p<0.001)',
    tiers: [1, 2, 3],
    tier_note: 'En Acceso completo: T-DM1 3.6 mg/kg cada 3 semanas × 14 ciclos según KATHERINE. En Recursos limitados con pago parcial o limitados: T-DM1 no está disponible; continuar Trastuzumab en monoterapia hasta completar 1 año como mejor alternativa disponible (no equivale a T-DM1).',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 12,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_13_ENDOCRINE_NERATINIB,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Terapia Adyuvante RH+',
    title: 'Terapia Endocrina Adyuvante (5–10 años) si RE/RP+ ± Neratinib',
    detail: 'Tamoxifeno o Inhibidor de Aromatasa (± supresión ovárica) según estado menopáusico',
    tiers: [1, 2, 3],
    tier_note: 'En tumores RH+: Terapia endocrina por 5 a 10 años en todos los entornos. En Acceso completo: considerar neratinib oral 240 mg/día durante 1 año tras completar trastuzumab en pacientes de alto riesgo RH+ (ensayo ExteNET). En Recursos limitados con pago parcial o limitados: neratinib no está disponible; optimizar hormonoterapia estándar.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 13,
    status: 'draft_ai',
    version: 2,
    origin: 'ai'
  }
];

export const REAL_HER2_EDGES = [
  {
    id: 'b1000001-0000-4000-8000-000000000001',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_1_DIAG,
    to_node: NODE_IDS.NODE_2_STAGE,
    label: null,
    tone: 'neutral' as const,
    sort: 1
  },
  {
    id: 'b1000001-0000-4000-8000-000000000002',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_2_STAGE,
    to_node: NODE_IDS.NODE_3_SURGERY,
    label: 'NO (cT1 cN0)',
    tone: 'no' as const,
    sort: 2
  },
  {
    id: 'b1000001-0000-4000-8000-000000000003',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_3_SURGERY,
    to_node: NODE_IDS.NODE_4_APT,
    label: 'pT1b-c pN0 (0.6–2.0 cm)',
    tone: 'yes' as const,
    sort: 3
  },
  {
    id: 'b1000001-0000-4000-8000-000000000008',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_3_SURGERY,
    to_node: NODE_IDS.NODE_11_SURG_PT1A,
    label: 'pT1a pN0 (≤ 0.5 cm)',
    tone: 'neutral' as const,
    sort: 4
  },
  {
    id: 'b1000001-0000-4000-8000-000000000009',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_3_SURGERY,
    to_node: NODE_IDS.NODE_12_SURG_HIGH_RISK,
    label: 'Hallazgo pN+ o pT2+ inesperado',
    tone: 'no' as const,
    sort: 5
  },
  {
    id: 'b1000001-0000-4000-8000-000000000004',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_2_STAGE,
    to_node: NODE_IDS.NODE_5_NEOADJ,
    label: 'SÍ (≥ cT2 o cN+)',
    tone: 'yes' as const,
    sort: 6
  },
  {
    id: 'b1000001-0000-4000-8000-000000000005',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_5_NEOADJ,
    to_node: NODE_IDS.NODE_6_PCR,
    label: 'Cirugía tras neoadyuvancia',
    tone: 'neutral' as const,
    sort: 7
  },
  {
    id: 'b1000001-0000-4000-8000-000000000006',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_6_PCR,
    to_node: NODE_IDS.NODE_7_COMPLETE,
    label: 'SÍ (pCR: ypT0/is ypN0)',
    tone: 'yes' as const,
    sort: 8
  },
  {
    id: 'b1000001-0000-4000-8000-000000000007',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_6_PCR,
    to_node: NODE_IDS.NODE_9_RESIDUAL_DECISION,
    label: 'NO (Residual invasivo: ypT+ o ypN+)',
    tone: 'no' as const,
    sort: 9
  },
  {
    id: 'b1000001-0000-4000-8000-000000000010',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_9_RESIDUAL_DECISION,
    to_node: NODE_IDS.NODE_10_TDXD,
    label: 'SÍ: Alto riesgo (ypN+ o inoperable cT4/cN2-3 inicial)',
    tone: 'yes' as const,
    sort: 10
  },
  {
    id: 'b1000001-0000-4000-8000-000000000011',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_9_RESIDUAL_DECISION,
    to_node: NODE_IDS.NODE_8_KATHERINE,
    label: 'NO: Sin alto riesgo (ypT+ ypN0 tras cT2-3 cN0)',
    tone: 'no' as const,
    sort: 11
  },
  {
    id: 'b1000001-0000-4000-8000-000000000012',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_7_COMPLETE,
    to_node: NODE_IDS.NODE_13_ENDOCRINE_NERATINIB,
    label: 'Si Receptores Hormonales Positivos (RH+)',
    tone: 'neutral' as const,
    sort: 12
  },
  {
    id: 'b1000001-0000-4000-8000-000000000013',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_8_KATHERINE,
    to_node: NODE_IDS.NODE_13_ENDOCRINE_NERATINIB,
    label: 'Si Receptores Hormonales Positivos (RH+)',
    tone: 'neutral' as const,
    sort: 13
  },
  {
    id: 'b1000001-0000-4000-8000-000000000014',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_10_TDXD,
    to_node: NODE_IDS.NODE_13_ENDOCRINE_NERATINIB,
    label: 'Si Receptores Hormonales Positivos (RH+)',
    tone: 'neutral' as const,
    sort: 14
  }
];

export const CHAPTER_NODE_LINKS = [
  { chapter_id: CHAPTER_IDS.CAP_1, node_id: NODE_IDS.NODE_1_DIAG },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_1_DIAG },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_2_STAGE },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_3_SURGERY },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_7_COMPLETE },
  { chapter_id: CHAPTER_IDS.CAP_3, node_id: NODE_IDS.NODE_1_DIAG },
  { chapter_id: CHAPTER_IDS.CAP_3, node_id: NODE_IDS.NODE_2_STAGE },
  { chapter_id: CHAPTER_IDS.CAP_3, node_id: NODE_IDS.NODE_3_SURGERY },
  { chapter_id: CHAPTER_IDS.CAP_3, node_id: NODE_IDS.NODE_4_APT },
  { chapter_id: CHAPTER_IDS.CAP_4, node_id: NODE_IDS.NODE_1_DIAG },
  { chapter_id: CHAPTER_IDS.CAP_4, node_id: NODE_IDS.NODE_2_STAGE },
  { chapter_id: CHAPTER_IDS.CAP_4, node_id: NODE_IDS.NODE_5_NEOADJ },
  { chapter_id: CHAPTER_IDS.CAP_4, node_id: NODE_IDS.NODE_6_PCR },
  { chapter_id: CHAPTER_IDS.CAP_4, node_id: NODE_IDS.NODE_7_COMPLETE },
  { chapter_id: CHAPTER_IDS.CAP_5, node_id: NODE_IDS.NODE_6_PCR },
  { chapter_id: CHAPTER_IDS.CAP_5, node_id: NODE_IDS.NODE_9_RESIDUAL_DECISION },
  { chapter_id: CHAPTER_IDS.CAP_5, node_id: NODE_IDS.NODE_8_KATHERINE },
  { chapter_id: CHAPTER_IDS.CAP_5, node_id: NODE_IDS.NODE_10_TDXD }
];

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  console.log('--- IMPORTACIÓN DEL ALGORITMO DRAFT v2 DE HER2+ TEMPRANO ---');
  console.log(`Escenario: ${SCENARIO_ID}`);

  // 1. Insertar / Actualizar nodos con status = 'draft_ai'
  for (const node of REAL_HER2_NODES) {
    const { error } = await supabase
      .from('algorithm_nodes')
      .upsert(node, { onConflict: 'id' });

    if (error) {
      console.error(`Error upserting node ${node.id}:`, error);
      throw error;
    }
  }
  console.log(`✓ ${REAL_HER2_NODES.length} nodos insertados/actualizados con status = 'draft_ai' (v2).`);

  // 2. Insertar / Actualizar aristas
  for (const edge of REAL_HER2_EDGES) {
    const { error } = await supabase
      .from('algorithm_edges')
      .upsert(edge, { onConflict: 'id' });

    if (error) {
      console.error(`Error upserting edge ${edge.id}:`, error);
      throw error;
    }
  }
  console.log(`✓ ${REAL_HER2_EDGES.length} aristas insertadas/actualizadas.`);

  // 3. Vincular chapter_nodes con los UUIDs reales
  for (const link of CHAPTER_NODE_LINKS) {
    const { error } = await supabase
      .from('chapter_nodes')
      .upsert(link, { onConflict: 'chapter_id,node_id' });

    if (error) {
      console.warn(`Warning upserting chapter_node link:`, error.message);
    }
  }
  console.log(`✓ chapter_nodes vinculados a los 5 capítulos con UUIDs reales.`);

  // 4. Exportar archivo Markdown para revisión del coordinador / Dr. Ramírez
  const reviewDir = path.resolve(process.cwd(), 'docs/review/her2-temprano');
  if (!fs.existsSync(reviewDir)) {
    fs.mkdirSync(reviewDir, { recursive: true });
  }

  const reviewMdPath = path.join(reviewDir, '2026-11-05-algoritmo-draft.md');
  const markdownContent = `# Algoritmo Clínico Draft v2 · HER2+ Temprano (Neoadyuvancia y Adyuvancia)

- **Escenario ID:** \`${SCENARIO_ID}\`
- **Escenario:** HER2+ temprano: neoadyuvancia y adyuvancia
- **Estado:** \`draft_ai\` (Pendiente de veredicto del Dr. Ramírez / Coordinador)
- **Fecha:** 2026-11-05 (Revisión v2 corrigiendo los 8 puntos del veredicto)
- **Nodos:** ${REAL_HER2_NODES.length} nodos (1 start, 3 decision, 9 outcome)
- **Aristas:** ${REAL_HER2_EDGES.length} conexiones con bifurcación clínica

---

## 1. Nodos del Algoritmo (v2)

| Sort | ID | Tipo | Kicker | Título | Evidencia | Entornos (Tiers) | Consideración de Entorno (\`tier_note\`) |
|---|---|---|---|---|---|---|---|
${REAL_HER2_NODES.map(n => `| ${n.sort} | \`${n.id}\` | \`${n.kind}\` | ${n.kicker} | **${n.title}** | ${n.evidence_level} | ${n.tiers.join(', ')} | ${n.tier_note} |`).join('\n')}

---

## 2. Aristas y Conexiones (Ramas de Decisión v2)

| Sort | ID | Desde | Hacia | Etiqueta Clínica | Tono |
|---|---|---|---|---|---|
${REAL_HER2_EDGES.map(e => {
  const fromN = REAL_HER2_NODES.find(n => n.id === e.from_node)?.title || e.from_node;
  const toN = REAL_HER2_NODES.find(n => n.id === e.to_node)?.title || e.to_node;
  return `| ${e.sort} | \`${e.id}\` | ${fromN} | ${toN} | **${e.label || '(flujo directo)'}** | \`${e.tone}\` |`;
}).join('\n')}

---

## 3. Vinculación Pedagógica con los Capítulos Publicados de la Ruta (con UUIDs reales)

| Capítulo | Título | Nodos Encendidos (UUIDs reales) | Concepto Clave Resaltado |
|---|---|---|---|
| Cap. 1 | La era de la amplificación de HER2 | \`${NODE_IDS.NODE_1_DIAG}\` | Confirmación histológica y FISH en acceso completo vs IHC 3+ en recursos limitados (IHC 2+ sin ISH no clasifica como HER2+) |
| Cap. 2 | La revolución adyuvante: Trastuzumab en HERA y NSABP B-31 | \`${NODE_IDS.NODE_1_DIAG}\`, \`${NODE_IDS.NODE_2_STAGE}\`, \`${NODE_IDS.NODE_3_SURGERY}\`, \`${NODE_IDS.NODE_7_COMPLETE}\` | Trastuzumab por 12 meses adyuvante tras cirugía |
| Cap. 3 | Desescalamiento y optimización de recursos (APT, PERSEPHONE) | \`${NODE_IDS.NODE_1_DIAG}\`, \`${NODE_IDS.NODE_2_STAGE}\`, \`${NODE_IDS.NODE_3_SURGERY}\`, \`${NODE_IDS.NODE_4_APT}\` | Régimen Paclitaxel + Trastuzumab (APT) en tumores pequeños pN0 |
| Cap. 4 | Doble bloqueo sinérgico (APHINITY) | \`${NODE_IDS.NODE_1_DIAG}\`, \`${NODE_IDS.NODE_2_STAGE}\`, \`${NODE_IDS.NODE_5_NEOADJ}\`, \`${NODE_IDS.NODE_6_PCR}\`, \`${NODE_IDS.NODE_7_COMPLETE}\` | TCHP neoadyuvante en ≥ cT2 o cN+; Trastuzumab monoterapia en Tier 2/3 |
| Cap. 5 | Terapia guiada por respuesta patológica (KATHERINE y DESTINY-Breast05) | \`${NODE_IDS.NODE_6_PCR}\`, \`${NODE_IDS.NODE_9_RESIDUAL_DECISION}\`, \`${NODE_IDS.NODE_8_KATHERINE}\`, \`${NODE_IDS.NODE_10_TDXD}\` | T-DXd en residual de alto riesgo (DESTINY-Breast05) vs T-DM1 en residual estándar (KATHERINE) |

---

> [!NOTE]
> Este algoritmo se encuentra en estado \`draft_ai\` en la base remota. Ningún nodo ha sido autopublicado.
`;

  fs.writeFileSync(reviewMdPath, markdownContent, 'utf-8');
  console.log(`✓ Archivo de revisión exportado: ${reviewMdPath}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
