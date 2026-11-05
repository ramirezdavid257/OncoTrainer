import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const cfg = loadPipelineConfig();
  const sb = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);
  const { data, error } = await sb.from('scenarios').select('id, slug, name').eq('slug', 'her2-temprano').single();
  if (error) throw error;
  console.log('Scenario her2-temprano:', data);
}

main().catch(console.error);
