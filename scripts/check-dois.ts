import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const ids = ['fca0b05c-1e01-4eb5-8eb5-87b19df172bb', 'eb483bc1-2968-4ce4-9c3d-de1b10481ec4'];
  const { data: qData } = await supabase.from('questions').select('id, title, rationale, guideline_ref').in('id', ids);
  for (const q of qData || []) {
    console.log('ID:', q.id);
    console.log('Rationale:', q.rationale);
    console.log('Guideline ref:', q.guideline_ref);
    const { data: qTrials } = await supabase.from('question_trials').select('*').eq('question_id', q.id);
    console.log('Question trials:', qTrials);
  }
}

main().catch(console.error);
