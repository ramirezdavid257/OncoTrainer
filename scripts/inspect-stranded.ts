import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const ids = ['fca0b05c-1e01-4eb5-8eb5-87b19df172bb', 'eb483bc1-2968-4ce4-9c3d-de1b10481ec4'];
  const { data: qData, error: qErr } = await supabase.from('questions').select('*').in('id', ids);
  if (qErr) {
    console.error('Error fetching questions:', qErr);
    return;
  }
  for (const q of qData || []) {
    console.log('--- Question:', q.id, 'v' + q.version, 'status=' + q.status, 'tier=' + q.tier);
    console.log('Title:', q.title);
    console.log('Vignette:', q.vignette);
    console.log('Stem:', q.stem);
    console.log('Source key:', q.source_key);
    const { data: opts } = await supabase.from('question_options').select('*').eq('question_id', q.id).order('letter');
    console.log('Options count:', opts?.length);
    for (const o of opts || []) {
      console.log(`  [${o.letter}] (correct: ${o.is_correct}) ${o.body}`);
    }
  }
}

main().catch(console.error);
