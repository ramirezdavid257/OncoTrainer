import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '67a6a2ab-d15d-4998-8bae-7fed2da04334';

  const { data: chs } = await supabase.from('route_chapters').select('*').eq('scenario_id', scenarioId);
  const { data: nodes } = await supabase.from('algorithm_nodes').select('*').eq('scenario_id', scenarioId);
  const { data: edges } = await supabase.from('algorithm_edges').select('*');

  console.log(`Capítulos para rh-adyuvante (${chs?.length || 0}):`, chs);
  console.log(`Nodos para rh-adyuvante (${nodes?.length || 0}):`, nodes);
}

main().catch(console.error);
