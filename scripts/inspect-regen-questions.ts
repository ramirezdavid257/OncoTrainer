import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

async function main() {
  const ids = ['123ee13e', 'f7d934ce', '6052605b', 'e3183cc0', 'c0288ae6', 'e1ea6d87'];
  for (const prefix of ids) {
    const minUuid = `${prefix}-0000-0000-0000-000000000000`;
    const maxUuid = `${prefix}-ffff-ffff-ffff-ffffffffffff`;
    const { data: q, error } = await supabase
      .from('questions')
      .select('id, version, scenario_id, tier, vignette, stem, rationale, guideline_ref, status, created_at')
      .gte('id', minUuid)
      .lte('id', maxUuid)
      .order('version', { ascending: false });

    if (error) {
      console.error(`Error querying ${prefix}:`, error);
      continue;
    }
    if (!q || q.length === 0) {
      console.log('Not found:', prefix);
      continue;
    }
    const item = q[0];
    const { data: opts } = await supabase
      .from('question_options')
      .select('letter, body, is_correct, explanation')
      .eq('question_id', item.id)
      .order('letter');

    const { data: trials } = await supabase
      .from('question_trials')
      .select('trial_id, trials(id, trial_name, acronym, abstract_snapshot)')
      .eq('question_id', item.id);

    console.log('================================================================');
    console.log(`QUESTION ${item.id} (ver ${item.version}, scenario: ${item.scenario_id}, tier: ${item.tier}, status: ${item.status})`);
    console.log('Vignette:\n', item.vignette);
    console.log('Stem:\n', item.stem);
    console.log('Guideline ref:\n', item.guideline_ref);
    console.log('Rationale:\n', item.rationale);
    console.log('Trials:\n', JSON.stringify(trials, null, 2));
    console.log('Options:');
    opts?.forEach((o) =>
      console.log(` [${o.is_correct ? 'X' : ' '}] ${o.letter}: ${o.body}\n      -> ${o.explanation}`)
    );
  }
}

main().catch(console.error);
