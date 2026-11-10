import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: trials, error } = await supabase
    .from('trials')
    .select('id, acronym, year, doi, title, abstract_snapshot, ci_level, n, pmid, status')
    .order('acronym');

  if (error) {
    console.error('Error fetching trials:', error);
    return;
  }

  console.log(`=== ENSAYOS EN EL CATÁLOGO (${trials?.length || 0}) ===`);
  for (const t of trials || []) {
    console.log(`- [${t.acronym}] (${t.year}) DOI: ${t.doi} Status: ${t.status}`);
    console.log(`  Title: ${t.title}`);
    console.log(`  Abstract snippet: ${(t.abstract_snapshot || '').slice(0, 150)}...\n`);
  }
}

main().catch(console.error);
