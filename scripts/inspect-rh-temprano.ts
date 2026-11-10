import { executeRemoteSql } from './remote-sql';

async function main() {
  const scId = '67a6a2ab-d15d-4998-8bae-7fed2da04334'; // rh-adyuvante (RH+/HER2- temprano)

  // 1. Capítulos existentes
  const chapters = await executeRemoteSql(`
    SELECT id, scenario_id, position, title, era, reading_minutes, status, version
    FROM route_chapters
    WHERE scenario_id = '${scId}'
    ORDER BY position ASC, version DESC;
  `);
  console.log('=== CAPÍTULOS DE RUTA rh-adyuvante ===');
  console.table(chapters);

  // 2. Nodos existentes
  const nodes = await executeRemoteSql(`
    SELECT id, scenario_id, code, label, category, tier_note, status, version
    FROM algorithm_nodes
    WHERE scenario_id = '${scId}'
    ORDER BY code ASC;
  `);
  console.log('\n=== NODOS DE ALGORITMO rh-adyuvante ===');
  console.table(nodes);

  // 3. Aristas existentes
  const edges = await executeRemoteSql(`
    SELECT e.id, e.scenario_id, e.source_node_id, e.target_node_id, e.label, e.edge_type
    FROM algorithm_edges e
    WHERE e.scenario_id = '${scId}';
  `);
  console.log('\n=== ARISTAS DE ALGORITMO rh-adyuvante ===');
  console.table(edges);
}

main().catch(console.error);
