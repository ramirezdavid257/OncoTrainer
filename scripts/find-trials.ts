import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  const { data: trials } = await supabase
    .from('trials')
    .select('id, acronym, title, doi, pmid, key_results, abstract_snapshot')
    .or('acronym.ilike.%SOFT%,acronym.ilike.%TEXT%,title.ilike.%tamoxifen%,title.ilike.%ovarian%');

  console.log(JSON.stringify(trials, null, 2));
}

main().catch(console.error);
