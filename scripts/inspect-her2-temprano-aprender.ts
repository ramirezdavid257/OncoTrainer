import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '2fd6062b-21fa-47a2-8d67-6ebdd90d2f20'; // her2-temprano

  const { data: chs } = await supabase
    .from('route_chapters')
    .select('*')
    .eq('scenario_id', scenarioId)
    .order('sort_order');

  console.log(`=== CAPÍTULOS DE her2-temprano (${chs?.length || 0}) ===`);
  for (const c of chs || []) {
    console.log(`\nCapítulo ${c.sort_order}: ${c.title} (era: ${c.era})`);
    console.log(`Paradigm shift: ${c.paradigm_shift}`);
    console.log(`Narrative snippet: ${c.narrative.slice(0, 150)}...`);
    console.log(`Status: ${c.status}, Tier: ${c.tier}, Version: ${c.version}`);
  }

  const { data: nodes } = await supabase
    .from('algorithm_nodes')
    .select('*')
    .eq('scenario_id', scenarioId)
    .order('sort');

  console.log(`\n=== NODOS DE her2-temprano (${nodes?.length || 0}) ===`);
  for (const n of nodes || []) {
    console.log(`- [${n.id.slice(0, 8)}] (${n.kind}) "${n.title}" | tiers: ${JSON.stringify(n.tiers)} | tier_note: "${n.tier_note || ''}"`);
  }
}

main().catch(console.error);
