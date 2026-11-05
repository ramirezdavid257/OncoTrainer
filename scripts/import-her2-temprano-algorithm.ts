import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const SCENARIO_ID = '2fd6062b-21fa-47a2-8d67-6ebdd90d2f20'; // her2-temprano

// Definición de UUIDs fijos y reproducibles para el grafo de her2-temprano
const NODE_IDS = {
  NODE_1_DIAG: 'a1000001-0000-4000-8000-000000000001',
  NODE_2_STAGE: 'a1000001-0000-4000-8000-000000000002',
  NODE_3_SURGERY: 'a1000001-0000-4000-8000-000000000003',
  NODE_4_APT: 'a1000001-0000-4000-8000-000000000004',
  NODE_5_NEOADJ: 'a1000001-0000-4000-8000-000000000005',
  NODE_6_PCR: 'a1000001-0000-4000-8000-000000000006',
  NODE_7_COMPLETE: 'a1000001-0000-4000-8000-000000000007',
  NODE_8_KATHERINE: 'a1000001-0000-4000-8000-000000000008'
};

const CHAPTER_IDS = {
  CAP_1: 'f7b5ff01-1ccc-4b92-a11c-b9486ccf6fdf',
  CAP_2: '940267bf-903a-4f3f-8ed1-74124ca7d419',
  CAP_3: 'b5b3275a-42a7-48b1-89b9-284491af9f80',
  CAP_4: '4c91ac67-4b78-41ee-963c-f5bb973a593d',
  CAP_5: 'b6797d9e-1ed8-4811-ad6f-2ce4e98a19ce'
};

const REAL_HER2_NODES = [
  {
    id: NODE_IDS.NODE_1_DIAG,
    scenario_id: SCENARIO_ID,
    kind: 'start',
    kicker: 'Evaluación Inicial',
    title: 'Biopsia Mamaria y Estadificación: HER2+ (IHC 3+ o ISH+)',
    detail: 'Confirmación histológica y determinación de receptores hormonales (RE/RP) y Ki-67',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados: pruebas ISH/FISH no disponibles de rutina; el diagnóstico se fundamenta en IHC 3+ estandarizada (consenso ASCO/CAP).',
    evidence_level: 'ESMO I, A / ASCO-CAP',
    sort: 1,
    status: 'draft_ai',
    version: 1,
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
    tier_note: 'Aplica en todos los entornos: la estadificación clínica rigurosa define la bifurcación entre cirugía inicial vs neoadyuvancia.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 2,
    status: 'draft_ai',
    version: 1,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_3_SURGERY,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Bajo Riesgo (cT1a-b cN0)',
    title: 'Cirugía Primaria de Entrada (Lumpectomía/Mastectomía + BSGC)',
    detail: 'Resección conservadora o radical con biopsia de ganglio centinela para patología definitiva',
    tiers: [1, 2, 3],
    tier_note: 'Estándar quirúrgico universal sin restricción por nivel de recursos.',
    evidence_level: 'ESMO I, A',
    sort: 3,
    status: 'draft_ai',
    version: 1,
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
    version: 1,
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
    sort: 5,
    status: 'draft_ai',
    version: 1,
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
    sort: 6,
    status: 'draft_ai',
    version: 1,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_7_COMPLETE,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Mantenimiento en pCR',
    title: 'Completar Trastuzumab ± Pertuzumab Adyuvante hasta 1 Año',
    detail: '14 ciclos restantes cada 3 semanas con monitoreo ecocardiográfico de FEVI cada 3 meses',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados con pago parcial o limitados: Trastuzumab biosimilar en monoterapia por 1 año.',
    evidence_level: 'ESMO I, A',
    sort: 7,
    status: 'draft_ai',
    version: 1,
    origin: 'ai'
  },
  {
    id: NODE_IDS.NODE_8_KATHERINE,
    scenario_id: SCENARIO_ID,
    kind: 'outcome',
    kicker: 'Enfermedad Residual Invasiva',
    title: 'Trastuzumab Emtansina (T-DM1) 3.6 mg/kg IV cada 3 semanas × 14 ciclos',
    detail: 'Ensayo KATHERINE: reducción del 50% en recurrencia invasiva (HR 0.50, IC95% 0.39–0.64; p<0.001)',
    tiers: [1, 2, 3],
    tier_note: 'En Recursos limitados con pago parcial o limitados: Los anticuerpos conjugados (T-DM1) no están disponibles. Se continúa Trastuzumab en monoterapia hasta completar 1 año.',
    evidence_level: 'ESMO I, A / NCCN 1',
    sort: 8,
    status: 'draft_ai',
    version: 1,
    origin: 'ai'
  }
];

const REAL_HER2_EDGES = [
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
    label: 'NO (cT1a-b cN0)',
    tone: 'no' as const,
    sort: 2
  },
  {
    id: 'b1000001-0000-4000-8000-000000000003',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_3_SURGERY,
    to_node: NODE_IDS.NODE_4_APT,
    label: 'pT1b-c pN0 resecado',
    tone: 'yes' as const,
    sort: 3
  },
  {
    id: 'b1000001-0000-4000-8000-000000000004',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_2_STAGE,
    to_node: NODE_IDS.NODE_5_NEOADJ,
    label: 'SÍ (≥ cT2 o cN+)',
    tone: 'yes' as const,
    sort: 4
  },
  {
    id: 'b1000001-0000-4000-8000-000000000005',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_5_NEOADJ,
    to_node: NODE_IDS.NODE_6_PCR,
    label: 'Cirugía tras neoadyuvancia',
    tone: 'neutral' as const,
    sort: 5
  },
  {
    id: 'b1000001-0000-4000-8000-000000000006',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_6_PCR,
    to_node: NODE_IDS.NODE_7_COMPLETE,
    label: 'SÍ (pCR: ypT0/is ypN0)',
    tone: 'yes' as const,
    sort: 6
  },
  {
    id: 'b1000001-0000-4000-8000-000000000007',
    scenario_id: SCENARIO_ID,
    from_node: NODE_IDS.NODE_6_PCR,
    to_node: NODE_IDS.NODE_8_KATHERINE,
    label: 'NO (Residual: ypT+ o ypN+)',
    tone: 'no' as const,
    sort: 7
  }
];

const CHAPTER_NODE_LINKS = [
  { chapter_id: CHAPTER_IDS.CAP_1, node_id: NODE_IDS.NODE_1_DIAG },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_2_STAGE },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_3_SURGERY },
  { chapter_id: CHAPTER_IDS.CAP_2, node_id: NODE_IDS.NODE_7_COMPLETE },
  { chapter_id: CHAPTER_IDS.CAP_3, node_id: NODE_IDS.NODE_4_APT },
  { chapter_id: CHAPTER_IDS.CAP_4, node_id: NODE_IDS.NODE_5_NEOADJ },
  { chapter_id: CHAPTER_IDS.CAP_5, node_id: NODE_IDS.NODE_6_PCR },
  { chapter_id: CHAPTER_IDS.CAP_5, node_id: NODE_IDS.NODE_8_KATHERINE }
];

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  console.log('--- IMPORTACIÓN DEL ALGORITMO DRAFT DE HER2+ TEMPRANO ---');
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
  console.log(`✓ 8 nodos insertados/actualizados con status = 'draft_ai'.`);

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
  console.log(`✓ 7 aristas insertadas/actualizadas.`);

  // 3. Vincular chapter_nodes
  for (const link of CHAPTER_NODE_LINKS) {
    const { error } = await supabase
      .from('chapter_nodes')
      .upsert(link, { onConflict: 'chapter_id,node_id' });

    if (error) {
      console.warn(`Warning upserting chapter_node link:`, error.message);
    }
  }
  console.log(`✓ chapter_nodes vinculados a los 5 capítulos.`);

  // 4. Exportar archivo Markdown para revisión del coordinador / Dr. Ramírez
  const reviewDir = path.resolve(process.cwd(), 'docs/review/her2-temprano');
  if (!fs.existsSync(reviewDir)) {
    fs.mkdirSync(reviewDir, { recursive: true });
  }

  const reviewMdPath = path.join(reviewDir, '2026-11-05-algoritmo-draft.md');
  const markdownContent = `# Algoritmo Clínico Draft · HER2+ Temprano (Neoadyuvancia y Adyuvancia)

- **Escenario ID:** \`${SCENARIO_ID}\`
- **Escenario:** HER2+ temprano: neoadyuvancia y adyuvancia
- **Estado:** \`draft_ai\` (Pendiente de veredicto del Dr. Ramírez / Coordinador)
- **Fecha:** 2026-11-05
- **Nodos:** 8 nodos (1 start, 2 decision, 5 outcome)
- **Aristas:** 7 conexiones con bifurcación clínica

---

## 1. Nodos del Algoritmo

| Sort | ID | Tipo | Kicker | Título | Evidencia | Entornos (Tiers) | Consideración de Entorno (\`tier_note\`) |
|---|---|---|---|---|---|---|---|
${REAL_HER2_NODES.map(n => `| ${n.sort} | \`${n.id}\` | \`${n.kind}\` | ${n.kicker} | **${n.title}** | ${n.evidence_level} | ${n.tiers.join(', ')} | ${n.tier_note} |`).join('\n')}

---

## 2. Aristas y Conexiones (Ramas de Decisión)

| Sort | ID | Desde | Hacia | Etiqueta Clínica | Tono |
|---|---|---|---|---|---|
${REAL_HER2_EDGES.map(e => {
  const fromN = REAL_HER2_NODES.find(n => n.id === e.from_node)?.title || e.from_node;
  const toN = REAL_HER2_NODES.find(n => n.id === e.to_node)?.title || e.to_node;
  return `| ${e.sort} | \`${e.id}\` | ${fromN} | ${toN} | **${e.label || '(flujo directo)'}** | \`${e.tone}\` |`;
}).join('\n')}

---

## 3. Vinculación Pedagógica con los Capítulos Publicados de la Ruta

| Capítulo | Título | Nodos Encendidos | Concepto Clave Resaltado |
|---|---|---|---|
| Cap. 1 | La era de la amplificación de HER2 | \`node-1-diag\` | Confirmación histológica y FISH en acceso completo vs IHC 3+ en recursos limitados |
| Cap. 2 | La revolución adyuvante: Trastuzumab en HERA y NSABP B-31 | \`node-1-diag\`, \`node-2-stage\`, \`node-3-surgery\`, \`node-7-complete\` | Trastuzumab por 12 meses adyuvante tras cirugía |
| Cap. 3 | Desescalamiento y optimización de recursos (APT, PERSEPHONE) | \`node-1-diag\`, \`node-2-stage\`, \`node-3-surgery\`, \`node-4-apt\` | Régimen Paclitaxel + Trastuzumab (APT) en tumores pequeños pN0 |
| Cap. 4 | Doble bloqueo sinérgico (APHINITY) | \`node-1-diag\`, \`node-2-stage\`, \`node-5-neoadj\`, \`node-6-pcr\`, \`node-7-complete\` | TCHP neoadyuvante en ≥ cT2 o cN+; Trastuzumab monoterapia en Tier 2/3 |
| Cap. 5 | Terapia guiada por respuesta patológica (KATHERINE) | Los 8 nodos completos | T-DM1 en enfermedad residual (Tier 1) vs completar Trastuzumab (Tier 2/3) |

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
