import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

async function main() {
  const { data: trials, error } = await supabase
    .from('trials')
    .select('id, title, acronym, year, status, doi, key_results')
    .order('acronym');

  if (error) {
    console.error(error);
    return;
  }
  console.log(`Ensayos encontrados (${trials?.length}):`);
  trials?.forEach((t) => {
    const text = `${t.acronym || ''} ${t.title || ''} ${t.key_results || ''}`.toLowerCase();
    if (
      text.includes('lapatinib') ||
      text.includes('geyer') ||
      text.includes('egf') ||
      text.includes('celep')
    ) {
      console.log(`- [${t.status}] ${t.id} | ${t.acronym} | ${t.title} (${t.year})`);
    }
  });
}

main().catch(console.error);
