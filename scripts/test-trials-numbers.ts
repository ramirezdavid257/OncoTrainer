import {
  trialsHer2Temprano,
  trialsRhTemprano,
  trialsTnTemprano,
  trialsRhMetastasico,
  trialsHer2Metastasico,
  trialsTnMetastasico
} from './primera-ola/trialsCatalog';
import { verifySingleTrial } from '../pipeline/src/verify/verifier';
import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function testAll() {
  const crossref = new CrossrefClient();
  const pubmed = new PubMedClient();
  const supabase = createPipelineSupabaseClient();

  const allSets = [
    { name: 'her2-temprano', trials: trialsHer2Temprano },
    { name: 'rh-temprano', trials: trialsRhTemprano },
    { name: 'tn-temprano', trials: trialsTnTemprano },
    { name: 'rh-metastasico', trials: trialsRhMetastasico },
    { name: 'her2-metastasico', trials: trialsHer2Metastasico },
    { name: 'tn-metastasico', trials: trialsTnMetastasico }
  ];

  let totalFailed = 0;
  for (const set of allSets) {
    console.log(`\n=== Verificando ensayos para ${set.name} (${set.trials.length} ensayos) ===`);
    for (const t of set.trials) {
      const res = await verifySingleTrial(t as unknown as Record<string, unknown>, {
        client: supabase,
        crossrefClient: crossref,
        pubmedClient: pubmed
      });
      if (res.blockFailures.length > 0) {
        console.error(`  [FAIL] ${t.acronym} (${t.doi}):`);
        res.blockFailures.forEach((bf) => console.error(`    - ${bf}`));
        totalFailed++;
      } else {
        console.log(`  [OK] ${t.acronym}`);
      }
    }
  }

  console.log(`\nTotal ensayos con fallos bloqueantes: ${totalFailed}`);
  if (totalFailed > 0) process.exit(1);
}

testAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
