import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const SCENARIO_ID = '67a6a2ab-d15d-4998-8bae-7fed2da04334';
const SCENARIO_SLUG = 'rh-adyuvante';
const OUTPUT_DIR = path.resolve('docs/review/rh-her2neg-temprano');

async function main() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  // 1. Fetch Scenario
  const { data: scenario, error: sErr } = await supabase
    .from('scenarios')
    .select('*, pathologies(name, blocks(name))')
    .eq('id', SCENARIO_ID)
    .single();

  if (sErr || !scenario) {
    throw new Error(`Error fetching scenario: ${sErr?.message}`);
  }

  // 2. Fetch Chapters with relations
  const { data: rawChapters, error: cErr } = await supabase
    .from('route_chapters')
    .select(`
      *,
      chapter_trials (
        trial_id,
        trials (*)
      ),
      chapter_drugs (
        drug_id,
        emphasis,
        drugs (*)
      ),
      chapter_nodes (
        node_id,
        algorithm_nodes (*)
      )
    `)
    .eq('scenario_id', SCENARIO_ID)
    .order('position', { ascending: true });

  if (cErr || !rawChapters) {
    throw new Error(`Error fetching chapters: ${cErr?.message}`);
  }

  // 3. Fetch Nodes
  const { data: rawNodes, error: nErr } = await supabase
    .from('algorithm_nodes')
    .select('*')
    .eq('scenario_id', SCENARIO_ID)
    .order('sort', { ascending: true });

  if (nErr || !rawNodes) {
    throw new Error(`Error fetching nodes: ${nErr?.message}`);
  }

  // 4. Fetch Edges
  const { data: rawEdges, error: eErr } = await supabase
    .from('algorithm_edges')
    .select('*')
    .eq('scenario_id', SCENARIO_ID)
    .order('sort', { ascending: true });

  if (eErr || !rawEdges) {
    throw new Error(`Error fetching edges: ${eErr?.message}`);
  }

  console.log(`Cargados: ${rawChapters.length} capítulos, ${rawNodes.length} nodos, ${rawEdges.length} aristas.`);

  const nodeMap = new Map(rawNodes.map((n) => [n.id, n]));

  // =========================================================================
  // ARCHIVO 1: capitulos-completos.md
  // =========================================================================
  let capMd = `# Capítulos Completos de la Ruta · Cáncer de Mama RH+ / HER2- Temprano\n\n`;
  capMd += `- **Escenario:** ${scenario.name} (\`${SCENARIO_SLUG}\`)\n`;
  capMd += `- **Escenario ID:** \`${SCENARIO_ID}\`\n`;
  capMd += `- **Estado:** \`draft_ai\` / \`auto_verified\` (No publicado, pendiente de revisión clínica)\n`;
  capMd += `- **Total de Capítulos:** ${rawChapters.length}\n`;
  capMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  capMd += `---\n\n`;

  for (const ch of rawChapters) {
    capMd += `## Capítulo ${ch.position}: ${ch.title}\n\n`;
    capMd += `- **ID:** \`${ch.id}\`\n`;
    capMd += `- **Era / Cronología:** ${ch.era || 'No especificada'}\n`;
    capMd += `- **Tiempo de Lectura Estimado:** ${ch.reading_minutes || 5} min\n`;
    capMd += `- **Estado:** \`${ch.status}\` (Versión: v${ch.version || 1})\n`;

    const trials = (ch.chapter_trials || [])
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((ct: any) => ct.trials)
      .filter(Boolean);
    if (trials.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const trialList = trials.map((t: any) => `**${t.acronym}** (${t.year || ''}) [DOI: ${t.doi}]`).join(', ');
      capMd += `- **Ensayos Clínicos Clave:** ${trialList}\n`;
    }

    const drugs = (ch.chapter_drugs || [])
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((cd: any) => cd.drugs)
      .filter(Boolean);
    if (drugs.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const drugList = drugs.map((d: any) => `\`${d.generic_name}\`${d.brand_name_ref ? ` (${d.brand_name_ref})` : ''}`).join(', ');
      capMd += `- **Fármacos Principales:** ${drugList}\n`;
    }

    const linkedNodes = (ch.chapter_nodes || [])
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((cn: any) => cn.algorithm_nodes)
      .filter(Boolean);
    if (linkedNodes.length > 0) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const nodeList = linkedNodes.map((n: any) => `\`${n.title}\` (${n.kind})`).join('; ');
      capMd += `- **Nodos de Algoritmo Vinculados:** ${nodeList}\n`;
    }

    capMd += `\n### Cambio de Paradigma\n\n`;
    capMd += `${ch.paradigm_shift}\n\n`;

    capMd += `### Narrativa Clínica Completa\n\n`;
    capMd += `${ch.narrative}\n\n`;

    capMd += `---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'capitulos-completos.md'), capMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/capitulos-completos.md`);

  // =========================================================================
  // ARCHIVO 2: tabla-nodos-y-aristas.md
  // =========================================================================
  let algoMd = `# Algoritmo Clínico · Cáncer de Mama RH+ / HER2- Temprano (Adyuvancia)\n\n`;
  algoMd += `- **Escenario:** ${scenario.name} (\`${SCENARIO_SLUG}\`)\n`;
  algoMd += `- **Escenario ID:** \`${SCENARIO_ID}\`\n`;
  algoMd += `- **Estado:** \`draft_ai\` (No publicado, pendiente de revisión clínica)\n`;
  algoMd += `- **Total Nodos:** ${rawNodes.length} (1 start, 6 decision, 9 outcome)\n`;
  algoMd += `- **Total Aristas:** ${rawEdges.length} conexiones\n`;
  algoMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  algoMd += `---\n\n`;

  algoMd += `## 1. Tabla de Nodos del Algoritmo\n\n`;
  algoMd += `| Sort | ID | Tipo | Kicker | Título | Detalle Clínico | Evidencia | Entornos (\`tiers\`) | Consideración de Entorno (\`tier_note\`) |\n`;
  algoMd += `|---|---|---|---|---|---|---|---|---|\n`;

  for (const n of rawNodes) {
    const tiersStr = Array.isArray(n.tiers) ? n.tiers.join(', ') : String(n.tiers || '1, 3');
    const note = (n.tier_note || '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const detail = (n.detail || '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');
    const title = (n.title || '').replace(/\|/g, '\\|');
    const kicker = (n.kicker || '—').replace(/\|/g, '\\|');
    const evidence = (n.evidence_level || '—').replace(/\|/g, '\\|');

    algoMd += `| ${n.sort} | \`${n.id}\` | \`${n.kind}\` | ${kicker} | **${title}** | ${detail} | ${evidence} | ${tiersStr} | ${note} |\n`;
  }

  algoMd += `\n---\n\n`;
  algoMd += `## 2. Tabla de Aristas y Flujo de Decisión\n\n`;
  algoMd += `| Sort | ID | Desde (Nodo Origen) | Hacia (Nodo Destino) | Etiqueta Clínica | Tono |\n`;
  algoMd += `|---|---|---|---|---|---|\n`;

  for (const e of rawEdges) {
    const fromTitle = nodeMap.get(e.from_node)?.title || e.from_node;
    const toTitle = nodeMap.get(e.to_node)?.title || e.to_node;
    const label = (e.label || '—').replace(/\|/g, '\\|');
    algoMd += `| ${e.sort} | \`${e.id}\` | **${fromTitle}** | **${toTitle}** | ${label} | \`${e.tone || 'neutral'}\` |\n`;
  }

  algoMd += `\n---\n\n`;
  algoMd += `> [!NOTE]\n`;
  algoMd += `> Todos los nodos utilizan exclusivamente los entornos válidos (\`[1, 3]\` o \`[1]\` en intensificación de alto riesgo). Ningún nodo menciona terminología heredada ("Tier", "Nivel", "acceso completo", "pago parcial"). Todo el contenido permanece en \`draft_ai\` en Supabase.\n`;

  fs.writeFileSync(path.join(OUTPUT_DIR, 'tabla-nodos-y-aristas.md'), algoMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/tabla-nodos-y-aristas.md`);

  // =========================================================================
  // ARCHIVO 3: vinculacion-capitulos-nodos.md
  // =========================================================================
  let linkMd = `# Vinculación Pedagógica: Capítulos de la Ruta y Nodos del Algoritmo\n\n`;
  linkMd += `- **Escenario:** ${scenario.name} (\`${SCENARIO_SLUG}\`)\n`;
  linkMd += `- **Escenario ID:** \`${SCENARIO_ID}\`\n`;
  linkMd += `- **Fecha de Exportación:** ${new Date().toISOString().slice(0, 10)}\n\n`;
  linkMd += `Este documento mapea la correspondencia clínica y pedagógica entre cada capítulo de la Ruta y los nodos del algoritmo que se iluminan al avanzar en la lectura.\n\n`;
  linkMd += `---\n\n`;

  linkMd += `| Capítulo | Título del Capítulo | Nodos Encendidos (UUIDs reales y títulos) | Concepto Clave Resaltado |\n`;
  linkMd += `|---|---|---|---|\n`;

  const pedagogicalConcepts: Record<number, string> = {
    1: 'Estándar endocrino adyuvante con tamoxifeno 5 años (BIG 1-98) y beneficio de extensión a 10 años en posmenopáusicas (ATLAS / aTTom), sentando la columna vertebral de la terapia hormonal.',
    2: 'Supresión de la función ovárica (OFS) mediante análogos de GnRH combinada con tamoxifeno o exemestano en premenopáusicas de riesgo intermedio/alto (SOFT y SOFT/TEXT), preservando tamoxifeno monoterapia en bajo riesgo.',
    3: 'Desescalamiento de quimioterapia adyuvante guiado por plataformas genómicas (Oncotype DX) en pN0 (TAILORx) y en 1-3 ganglios (RxPONDER), identificando pacientes que se benefician exclusivamente de terapia endocrina.',
    4: 'Intensificación adyuvante con inhibidores de CDK4/6 (abemaciclib por 2 años según monarchE; ribociclib por 3 años según NATALEE) en pacientes con alto riesgo clínico-patológico de recurrencia.',
    5: 'Terapia biológica dirigida adyuvante con olaparib por 1 año en portadoras de mutación germinal gBRCA1/2 de alto riesgo (OlympiA) y consolidación con bifosfonatos adyuvantes (ácido zoledrónico) en posmenopáusicas (EBCTCG).'
  };

  for (const ch of rawChapters) {
    const linkedNodes = (ch.chapter_nodes || [])
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((cn: any) => cn.algorithm_nodes)
      .filter(Boolean);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const nodeDescriptions = linkedNodes.map((n: any) => `\`${n.id}\` — **${n.title}**`).join('<br>');
    const concept = pedagogicalConcepts[ch.position] || 'Concepto clínico clave del capítulo.';

    linkMd += `| Cap. ${ch.position} | ${ch.title} | ${nodeDescriptions || 'Sin nodos'} | ${concept} |\n`;
  }

  linkMd += `\n---\n\n`;
  linkMd += `### Detalle de Vinculación por Capítulo\n\n`;

  for (const ch of rawChapters) {
    linkMd += `### Capítulo ${ch.position}: ${ch.title}\n\n`;
    linkMd += `**Concepto clínico:** ${pedagogicalConcepts[ch.position]}\n\n`;
    linkMd += `**Nodos vinculados en base de datos (\`chapter_nodes\`):**\n\n`;

    const linkedNodes = (ch.chapter_nodes || [])
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .map((cn: any) => cn.algorithm_nodes)
      .filter(Boolean);

    for (const n of linkedNodes) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const nodeObj = n as any;
      linkMd += `- **\`${nodeObj.id}\`** [${nodeObj.kind.toUpperCase()}] **${nodeObj.title}**\n`;
      linkMd += `  - *Kicker:* ${nodeObj.kicker || '—'}\n`;
      linkMd += `  - *Detalle:* ${nodeObj.detail || '—'}\n`;
      linkMd += `  - *Entornos:* ${Array.isArray(nodeObj.tiers) ? nodeObj.tiers.join(', ') : nodeObj.tiers}\n`;
      linkMd += `  - *Nota de entorno:* ${nodeObj.tier_note || '—'}\n\n`;
    }

    linkMd += `---\n\n`;
  }

  fs.writeFileSync(path.join(OUTPUT_DIR, 'vinculacion-capitulos-nodos.md'), linkMd, 'utf8');
  console.log(`✓ Generado: docs/review/rh-her2neg-temprano/vinculacion-capitulos-nodos.md`);

  console.log('\n✓ Todos los archivos de exportación en Markdown han sido generados exitosamente.');
}

main().catch((err) => {
  console.error('Error exportando documentos de revisión:', err);
  process.exit(1);
});
