import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const keywords = ['monarch', 'natalee', 'olympia', 'atac', 'ebctcg', 'zoledron', 'bisphosphonate', 'bifosfonat'];
  const { data: trials } = await supabase.from('trials').select('id, acronym, year, doi, title, abstract_snapshot');

  for (const kw of keywords) {
    const matches = (trials || []).filter(t =>
      t.acronym.toLowerCase().includes(kw) ||
      (t.title && t.title.toLowerCase().includes(kw)) ||
      (t.abstract_snapshot && t.abstract_snapshot.toLowerCase().includes(kw))
    );
    console.log(`=== Keyword: "${kw}" -> ${matches.length} matches ===`);
    for (const m of matches) {
      console.log(`  [${m.acronym}] (${m.year}) DOI: ${m.doi}`);
      console.log(`  Title: ${m.title}`);
      console.log(`  Abstract: ${m.abstract_snapshot?.slice(0, 200)}...\n`);
    }
  }
}

main().catch(console.error);
