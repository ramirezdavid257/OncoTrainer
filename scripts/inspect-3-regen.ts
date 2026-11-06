import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  const { data: q } = await supabase
    .from('questions')
    .select(`
      id,
      kind,
      scenario_id,
      tier,
      difficulty,
      competency,
      title,
      vignette,
      stem,
      rationale,
      guideline_ref,
      status,
      version,
      review_note,
      question_options (
        letter,
        body,
        hint,
        is_correct,
        explanation
      ),
      question_trials (
        trial_id,
        trials (
          id,
          acronym,
          pmid,
          doi,
          abstract_snapshot,
          citation
        )
      )
    `)
    .eq('id', '601de8f9-5f07-4ea9-84a9-8b319554e99d')
    .single();

  console.log(JSON.stringify(q, null, 2));
}

main().catch(console.error);
