import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient.js';
import { verifySingleQuestion, verifySingleTrial } from '../pipeline/src/verify/verifier.js';
import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient.js';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient.js';

async function main() {
  const sb = createPipelineSupabaseClient();
  const crossref = new CrossrefClient();
  const pubmed = new PubMedClient();

  console.log('=== VERIFICANDO ENSAYO PERSEPHONE ===');
  const { data: trial } = await sb
    .from('trials')
    .select('*')
    .ilike('acronym', 'PERSEPHONE')
    .single();

  const trialRes = await verifySingleTrial(trial, {
    client: sb,
    crossrefClient: crossref,
    pubmedClient: pubmed
  });
  console.log('Trial checks:');
  for (const c of trialRes.checks) {
    console.log(`- ${c.check_name} (severity: ${c.severity}): ${c.passed ? 'PASS' : 'FAIL'} => ${c.message}`);
  }
  console.log('Trial blockFailures:', trialRes.blockFailures);

  console.log('\n=== VERIFICANDO CASO a08501d2 ===');
  const { data: q } = await sb
    .from('questions')
    .select('*, question_options(*)')
    .gte('id', 'a08501d2-0000-0000-0000-000000000000')
    .lte('id', 'a08501d2-ffff-ffff-ffff-ffffffffffff')
    .single();

  const qRes = await verifySingleQuestion(q, {
    client: sb,
    crossrefClient: crossref,
    pubmedClient: pubmed
  });
  console.log('Question checks:');
  for (const c of qRes.checks) {
    console.log(`- ${c.check_name} (severity: ${c.severity}): ${c.passed ? 'PASS' : 'FAIL'} => ${c.message}`);
  }
  console.log('Question blockFailures:', qRes.blockFailures);
}

main().catch(console.error);
