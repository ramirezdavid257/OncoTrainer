import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '2fd6062b-21fa-47a2-8d67-6ebdd90d2f20'; // her2-temprano

  const { data: chs, error } = await supabase
    .from('route_chapters')
    .select('id, position, title, era, reading_minutes, status, version')
    .eq('scenario_id', scenarioId)
    .order('position');

  if (error) console.error(error);
  console.log(`Capítulos de her2-temprano (${chs?.length}):`);
  for (const c of chs || []) {
    console.log(`- Cap ${c.position}: ${c.title} (v${c.version}, status: ${c.status})`);
  }
}

main().catch(console.error);
