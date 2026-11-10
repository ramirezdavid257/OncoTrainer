import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: scs, error } = await supabase.from('scenarios').select('*');
  console.log('Escenarios:', scs);
}

main().catch(console.error);
