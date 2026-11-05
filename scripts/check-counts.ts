import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const cfg = loadPipelineConfig();
  const sb = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);
  const { count } = await sb.from('questions_public').select('*', { count: 'exact', head: true });
  console.log('Public questions count:', count);

  const { count: algoDraftCount } = await sb.from('algorithm_nodes').select('*', { count: 'exact', head: true }).eq('status', 'draft_ai');
  console.log('Algorithm nodes in draft_ai:', algoDraftCount);

  const { count: algoPubCount } = await sb.from('algorithm_nodes').select('*', { count: 'exact', head: true }).eq('status', 'published');
  console.log('Algorithm nodes published:', algoPubCount);
}

main().catch(console.error);
