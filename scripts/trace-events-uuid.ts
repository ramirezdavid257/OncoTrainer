import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function main() {
  const fullUuids = [
    'e19c95a7-5523-4a27-8ef0-97cbf446a609',
    '8a746a67-0f6a-4191-822c-cf14ba3303f1',
    '069231b7-1d6b-4faa-9afb-42951f4635d5',
    'f7d934ce-b9f9-4076-a2f0-8600feb006b8',
    'e3183cc0-195c-42ca-80c0-5a69123951b7',
    'c0288ae6-4915-45d7-900e-ff4854cd596b'
  ];

  for (const u of fullUuids) {
    const { data } = await supabase
      .from('review_events')
      .select('*')
      .eq('entity_id', u)
      .order('id', { ascending: true });
    console.log(`\nEvents for ${u}:`);
    for (const e of (data || [])) {
      console.log(`  id=${e.id} v${e.version} ${e.from_status} -> ${e.to_status} (${e.actor_type}) note=${e.note?.slice(0, 50)}`);
    }
  }
}

main().catch(console.error);
