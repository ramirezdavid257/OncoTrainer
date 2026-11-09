import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey || config.supabaseAnonKey || '');

async function main() {
  const ids = [
    'e19c95a7',
    '8a746a67',
    '069231b7',
    'b63841a5',
    '246ca23d',
    'ed465a76'
  ];

  for (const id of ids) {
    const { data: events } = await supabase
      .from('review_events')
      .select('*')
      .ilike('entity_id', `${id}%`)
      .order('id', { ascending: true });
    console.log(`\n=== Review events for ${id} ===`);
    console.log(events);

    // Also look for mentions of this id in note of any review_events
    const { data: noteEvents } = await supabase
      .from('review_events')
      .select('*')
      .ilike('note', `%${id}%`)
      .order('id', { ascending: true });
    console.log(`=== Review events mentioning ${id} in note ===`);
    console.log(noteEvents);
  }
}

main().catch(console.error);
