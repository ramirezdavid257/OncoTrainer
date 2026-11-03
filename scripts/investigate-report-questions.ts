import { createClient } from '@supabase/supabase-js';

const REMOTE_URL = 'https://zrkyigwdaubndlsmjcux.supabase.co';
const REMOTE_SERVICE = 'REDACTED_SUPABASE_SECRET';

const supabase = createClient(REMOTE_URL, REMOTE_SERVICE, {
  auth: { autoRefreshToken: false, persistSession: false }
});

async function main() {
  const { data: jobs, error } = await supabase
    .from('generation_jobs')
    .select('id, entity_type, prompt_key, prompt_version, model, status, items_created, scope, created_at')
    .eq('model', 'manual')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching manual jobs:', error);
    return;
  }

  console.log(`Encontrados ${jobs.length} jobs con model = 'manual':\n`);
  for (const j of jobs) {
    // Check what content each job produced
    let producedSummary = '';
    if (j.entity_type === 'trials') {
      const { data: trials } = await supabase.from('trials').select('acronym, doi, status').eq('generation_job_id', j.id);
      producedSummary = `Trials (${trials?.length}): ` + (trials?.map(t => `${t.acronym} [${t.status}]`).join(', ') || 'ninguno');
    } else if (j.entity_type === 'questions') {
      const { data: qs } = await supabase.from('questions').select('id, title, status').eq('generation_job_id', j.id);
      producedSummary = `Questions (${qs?.length}): ` + (qs?.map(q => `${q.id.slice(0, 8)} [${q.status}]`).join(', ') || 'ninguna');
    } else if (j.entity_type === 'flashcards') {
      const { data: fc } = await supabase.from('flashcards').select('id, deck, status').eq('generation_job_id', j.id);
      producedSummary = `Flashcards (${fc?.length}): ` + (fc?.map(f => `${f.deck} [${f.status}]`).join(', ') || 'ninguna');
    } else if (j.entity_type === 'route_chapters') {
      const { data: ch } = await supabase.from('route_chapters').select('id, title, status').eq('generation_job_id', j.id);
      producedSummary = `Chapters (${ch?.length}): ` + (ch?.map(c => `${c.title} [${c.status}]`).join(', ') || 'ninguno');
    }
    console.log(`- Job ${j.id.slice(0, 8)} | ${j.entity_type} | ${j.prompt_key} | items: ${j.items_created} | fecha: ${j.created_at?.slice(0, 10)}`);
    console.log(`  Contenido: ${producedSummary}`);
    console.log(`  Scope: ${JSON.stringify(j.scope)}`);
  }
}

main().catch(console.error);
