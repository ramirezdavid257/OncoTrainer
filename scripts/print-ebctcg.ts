import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: t } = await supabase
    .from('trials')
    .select('id, acronym, year, doi, title, abstract_snapshot, ci_level, n, pmid')
    .eq('acronym', 'EBCTCG bifosfonatos')
    .single();

  console.log(`ENSAYO: ${t?.acronym} (${t?.year}) | DOI: ${t?.doi} | N=${t?.n}`);
  console.log(`ABSTRACT:\n${t?.abstract_snapshot}\n`);
}

main().catch(console.error);
