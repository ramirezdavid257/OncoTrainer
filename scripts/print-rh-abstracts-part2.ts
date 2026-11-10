import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const acronyms = [
    'BIG 1-98',
    'ATLAS',
    'SOFT/TEXT',
    'RxPONDER',
    'OlympiA',
    'EBCTCG bifosfonatos'
  ];

  const { data: trials } = await supabase
    .from('trials')
    .select('id, acronym, year, doi, title, abstract_snapshot, ci_level, n, pmid')
    .in('acronym', acronyms);

  for (const t of trials || []) {
    console.log(`================================================================`);
    console.log(`ENSAYO: ${t.acronym} (${t.year}) | DOI: ${t.doi} | N=${t.n}`);
    console.log(`ABSTRACT COMPLETO:\n${t.abstract_snapshot}\n`);
  }
}

main().catch(console.error);
