import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';

const config = loadPipelineConfig();
const supabase = createClient(config.supabaseUrl, config.supabaseServiceRoleKey);

async function main() {
  const trialIds = [
    'f79c8224-d990-4480-8275-3c32099ec8f8', // GBG 26
    '1a5900b8-3cf6-4b35-b0be-989a84501fee', // HER2CLIMB
    '6fbc3f23-0574-41ca-b63e-4d79ef28afc4'  // TNT
  ];
  for (const id of trialIds) {
    const { data: t } = await supabase.from('trials').select('*').eq('id', id).single();
    if (!t) continue;
    console.log('================================================================');
    console.log(`TRIAL: ${t.acronym} (${t.year}) - ${t.title}`);
    console.log(`DOI: ${t.doi} | PMID: ${t.pmid} | Citation: ${t.citation}`);
    console.log(`HR: ${t.hr} (IC: ${t.ci_low}-${t.ci_high}) | P: ${t.p_value} | Endpoint: ${t.primary_endpoint}`);
    console.log(`Key results: ${t.key_results}`);
    console.log(`Abstract snapshot:\n${t.abstract_snapshot}\n`);
  }
}

main().catch(console.error);
