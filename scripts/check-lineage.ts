import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const keys = ['her2-temprano/02-casos-ancla.json#7', 'her2-temprano/02-casos-ancla.json#11'];
  const { data, error } = await supabase.from('questions').select('id, version, status, source_key, title').in('source_key', keys);
  console.log('Matching questions for source_keys:', data, error);
}

main().catch(console.error);
