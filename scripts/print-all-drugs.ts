import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: drugs } = await supabase
    .from('drugs')
    .select('id, generic_name')
    .order('generic_name');

  console.log('Total drugs in DB:', drugs?.length);
  for (const d of drugs || []) {
    console.log(`- ${d.generic_name} (${d.id})`);
  }
}

main().catch(console.error);
