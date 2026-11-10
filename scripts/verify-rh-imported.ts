import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '67a6a2ab-d15d-4998-8bae-7fed2da04334'; // rh-adyuvante

  // 1. Capítulos
  const { data: chs } = await supabase
    .from('route_chapters')
    .select('id, position, title, status, version, reading_minutes')
    .eq('scenario_id', scenarioId)
    .order('position');

  console.log(`=== CAPÍTULOS (${chs?.length}) ===`);
  for (const c of chs || []) {
    console.log(`Cap ${c.position}: ${c.title} [${c.status}, v${c.version}, ${c.reading_minutes}m] (${c.id.slice(0, 8)})`);
  }

  // 2. Nodos
  const { data: nodes } = await supabase
    .from('algorithm_nodes')
    .select('id, sort, kind, title, status, tiers, tier_note')
    .eq('scenario_id', scenarioId)
    .order('sort');

  console.log(`\n=== NODOS (${nodes?.length}) ===`);
  for (const n of nodes || []) {
    console.log(`Nodo ${n.sort} (${n.kind}) [tiers: ${JSON.stringify(n.tiers)}]: ${n.title.slice(0, 45)}... [${n.status}] (${n.id.slice(0, 8)})`);
  }

  // 3. Aristas
  const { data: edges } = await supabase
    .from('algorithm_edges')
    .select('id, sort, from_node, to_node, label, tone')
    .eq('scenario_id', scenarioId)
    .order('sort');

  console.log(`\n=== ARISTAS (${edges?.length}) ===`);
  for (const e of edges || []) {
    console.log(`Arista ${e.sort}: ${e.from_node.slice(0, 8)} -> ${e.to_node.slice(0, 8)} [${e.label}] (${e.tone})`);
  }

  // 4. Chapter Nodes
  const { data: chNodes } = await supabase
    .from('chapter_nodes')
    .select('chapter_id, node_id');

  const rhChIds = new Set(chs?.map((c) => c.id) || []);
  const rhChNodes = chNodes?.filter((cn) => rhChIds.has(cn.chapter_id)) || [];
  console.log(`\n=== CHAPTER_NODES VINCULADOS (${rhChNodes.length}) ===`);

  // 5. Chapter Trials
  const { data: chTrials } = await supabase
    .from('chapter_trials')
    .select('chapter_id, trial_id, trials(acronym)');

  const rhChTrials = chTrials?.filter((ct) => rhChIds.has(ct.chapter_id)) || [];
  console.log(`\n=== CHAPTER_TRIALS VINCULADOS (${rhChTrials.length}) ===`);
  for (const ct of rhChTrials) {
    console.log(`Chapter ${ct.chapter_id.slice(0, 8)} -> Trial ${((ct as any).trials?.acronym)}`);
  }
}

main().catch(console.error);
