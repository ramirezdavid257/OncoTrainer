import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '2fd6062b-21fa-47a2-8d67-6ebdd90d2f20';

  const { data: ch } = await supabase
    .from('route_chapters')
    .select('*')
    .eq('scenario_id', scenarioId)
    .eq('position', 5)
    .eq('status', 'published')
    .single();

  console.log(`TITULO: ${ch.title}`);
  console.log(`ERA: ${ch.era}`);
  console.log(`PARADIGM SHIFT: ${ch.paradigm_shift}`);
  console.log(`READING MINUTES: ${ch.reading_minutes}`);
  console.log(`NARRATIVE:\n${ch.narrative}`);
}

main().catch(console.error);
