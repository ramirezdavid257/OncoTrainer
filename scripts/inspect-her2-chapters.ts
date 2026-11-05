import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

  const { data: chapters, error } = await supabase
    .from('route_chapters')
    .select('*, chapter_trials(trial_id, trials(*)), chapter_drugs(drug_id, drugs(*))')
    .eq('status', 'published')
    .order('position');

  if (error) {
    console.error('Error fetching chapters:', error);
    return;
  }

  console.log(`Capítulos publicados encontrados: ${chapters.length}`);
  for (const c of chapters) {
    console.log(`\n======================================================`);
    console.log(`CAPÍTULO ${c.position}: ${c.title} (Era: ${c.era || 'N/A'}, ${c.reading_minutes || 5} min)`);
    console.log(`ID: ${c.id}`);
    console.log(`Ensayos:`, c.chapter_trials?.map((ct: any) => ct.trials?.acronym).join(', ') || 'Ninguno');
    console.log(`Fármacos:`, c.chapter_drugs?.map((cd: any) => cd.drugs?.generic_name).join(', ') || 'Ninguno');
    console.log(`Paradigma:`, c.paradigm_shift);
    console.log(`Narrativa (primeros 200 caracteres):`, c.narrative.slice(0, 200) + '...');
  }
}

main().catch(console.error);
