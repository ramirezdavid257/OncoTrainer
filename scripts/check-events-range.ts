import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function main() {
  // Let's inspect events 4320 to 4330
  const { data: events } = await supabase
    .from('review_events')
    .select('*')
    .gte('id', 4320)
    .lte('id', 4335)
    .order('id', { ascending: true });
  console.log('Events 4320 to 4335:');
  for (const e of (events || [])) {
    console.log(`ev #${e.id}: entity=${e.entity_id?.slice(0, 8)} v${e.version} ${e.from_status} -> ${e.to_status} | note=${e.note}`);
  }
}

main().catch(console.error);
