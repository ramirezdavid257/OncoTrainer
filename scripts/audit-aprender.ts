import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  console.log('--- AUDITORÍA DE CONTENIDO DE APRENDER EN REMOTO ---');

  // 1. Escenarios
  const { data: scenarios, error: scenErr } = await supabase
    .from('scenarios')
    .select('id, name, slug, status')
    .order('name');

  if (scenErr) {
    console.error('Error fetching scenarios:', scenErr);
    return;
  }

  // 2. Capítulos de la ruta (route_chapters)
  const { data: chapters, error: chapErr } = await supabase
    .from('route_chapters')
    .select('id, scenario_id, title, position, status, version');

  if (chapErr) {
    console.error('Error fetching chapters:', chapErr);
    return;
  }

  // 3. Nodos de algoritmo (algorithm_nodes)
  const { data: nodes, error: nodeErr } = await supabase
    .from('algorithm_nodes')
    .select('id, scenario_id, kind, title, status, version');

  if (nodeErr) {
    console.error('Error fetching nodes:', nodeErr);
    return;
  }

  // 4. Aristas de algoritmo (algorithm_edges)
  const { data: edges, error: edgeErr } = await supabase
    .from('algorithm_edges')
    .select('id, scenario_id, from_node, to_node, label, tone');

  if (edgeErr) {
    console.error('Error fetching edges:', edgeErr);
    return;
  }

  console.log(`\nTotal escenarios: ${scenarios.length}`);
  console.log(`Total capítulos: ${chapters.length}`);
  console.log(`Total nodos de algoritmo: ${nodes.length}`);
  console.log(`Total aristas de algoritmo: ${edges.length}\n`);

  console.log('| Escenario | Slug | Capítulos | Nodos Algoritmo | Aristas Algoritmo | Estados |');
  console.log('|---|---|---|---|---|---|');

  for (const scen of scenarios) {
    const scenChapters = chapters.filter((c) => c.scenario_id === scen.id);
    const scenNodes = nodes.filter((n) => n.scenario_id === scen.id);
    const scenEdges = edges.filter((e) => e.scenario_id === scen.id);

    const statuses = new Set([
      ...scenChapters.map((c) => `cap:${c.status}`),
      ...scenNodes.map((n) => `nodo:${n.status}`)
    ]);

    console.log(
      `| ${scen.name} | \`${scen.slug}\` | ${scenChapters.length} | ${scenNodes.length} | ${scenEdges.length} | ${Array.from(statuses).join(', ') || 'sin contenido'} |`
    );
  }

  console.log('\n--- DETALLE DE CAPÍTULOS DE RUTA EXISTENTES ---');
  for (const c of chapters) {
    console.log(`- Cap. ${c.position}: "${c.title}" [status: ${c.status}, v${c.version}, id: ${c.id}]`);
  }
}

main().catch(console.error);
