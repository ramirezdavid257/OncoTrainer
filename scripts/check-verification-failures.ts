import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

async function main() {
  const config = loadPipelineConfig();
  const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);
  const scenarioId = '67a6a2ab-d15d-4998-8bae-7fed2da04334';

  const { data: chs } = await supabase
    .from('route_chapters')
    .select('position, title, status, review_note')
    .eq('scenario_id', scenarioId)
    .order('position');

  for (const c of chs || []) {
    console.log(`Cap ${c.position}: ${c.title} -> ${c.status}`);
    if (c.review_note) {
      console.log(`  FAIL NOTE: ${c.review_note}`);
    }
  }

  const { data: checks } = await supabase
    .from('verification_checks')
    .select('*')
    .eq('entity_type', 'route_chapters')
    .eq('passed', false)
    .order('created_at', { ascending: false })
    .limit(10);

  console.log('\nFailed verification_checks:');
  for (const chk of checks || []) {
    console.log(`- [${chk.entity_id.slice(0, 8)}] ${chk.check_name}: ${chk.detail}`);
  }
}

main().catch(console.error);
