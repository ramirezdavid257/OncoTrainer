import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const acronyms = [
    'BIG 1-98',
    'ATLAS',
    'SOFT',
    'SOFT/TEXT',
    'TAILORx',
    'RxPONDER',
    'monarchE',
    'NATALEE',
    'OlympiA',
    'EBCTCG bifosfonatos'
  ];

  const { data: trials, error } = await supabase
    .from('trials')
    .select('id, acronym, year, doi, title, abstract_snapshot, ci_level, n, pmid')
    .in('acronym', acronyms);

  if (error) {
    console.error(error);
    return;
  }

  for (const t of trials || []) {
    console.log(`================================================================`);
    console.log(`ENSAYO: ${t.acronym} (${t.year}) | DOI: ${t.doi} | N=${t.n}`);
    console.log(`TÍTULO: ${t.title}`);
    console.log(`ABSTRACT COMPLETO:\n${t.abstract_snapshot}\n`);
  }
}

main().catch(console.error);
