import fs from 'node:fs';
import path from 'node:path';
import { casesHer2Temprano } from './primera-ola/casesHer2Temprano';
import { casesRhTemprano } from './primera-ola/casesRhTemprano';
import { casesTnTemprano } from './primera-ola/casesTnTemprano';
import { casesRhMetastasico } from './primera-ola/casesRhMetastasico';
import { casesHer2Metastasico } from './primera-ola/casesHer2Metastasico';
import { casesTnMetastasico } from './primera-ola/casesTnMetastasico';

import {
  extractRationaleForDoi,
  verifyStatisticsInAbstract
} from '../pipeline/src/verify/utils/numbersExtractor';
import { normalizeDoi } from '../pipeline/src/importer/importer';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

const caseSets = [
  { name: 'casesHer2Temprano', file: 'scripts/primera-ola/casesHer2Temprano.ts', list: casesHer2Temprano },
  { name: 'casesRhTemprano', file: 'scripts/primera-ola/casesRhTemprano.ts', list: casesRhTemprano },
  { name: 'casesTnTemprano', file: 'scripts/primera-ola/casesTnTemprano.ts', list: casesTnTemprano },
  { name: 'casesRhMetastasico', file: 'scripts/primera-ola/casesRhMetastasico.ts', list: casesRhMetastasico },
  { name: 'casesHer2Metastasico', file: 'scripts/primera-ola/casesHer2Metastasico.ts', list: casesHer2Metastasico },
  { name: 'casesTnMetastasico', file: 'scripts/primera-ola/casesTnMetastasico.ts', list: casesTnMetastasico }
];

async function run() {
  const pubmed = new PubMedClient();
  const supabase = createPipelineSupabaseClient();
  const { data: allTrialsDb } = await supabase.from('trials').select('doi, acronym');

  let totalCaseFails = 0;

  for (const cs of caseSets) {
    console.log(`\n=== Verificando cifras en rationale de ${cs.name} (${cs.list.length} casos) ===`);
    for (let idx = 0; idx < cs.list.length; idx++) {
      const c: any = cs.list[idx];
      const trialDois = ((c.trial_dois || []) as string[]).map(normalizeDoi);
      const rationale = String(c.rationale || '');

      const trialsInfo = trialDois.map((d) => {
        const found = allTrialsDb?.find((t) => normalizeDoi(t.doi) === d);
        return { doi: d, acronym: found?.acronym };
      });

      for (const doi of trialDois) {
        const article = await pubmed.getArticleByDoi(doi);
        const abstract = article.abstract || null;
        if (!abstract) {
          console.warn(`  [WARN] Case #${idx} '${c.title}': No abstract found in cache for DOI ${doi}`);
          continue;
        }

        const relevantRationale = extractRationaleForDoi(rationale, doi, trialDois, trialsInfo);
        const numbersCheck = verifyStatisticsInAbstract(relevantRationale, abstract);

        if (!numbersCheck.passed) {
          console.error(`  [FAIL] Case #${idx} '${c.title}' (DOI ${doi}):`);
          numbersCheck.missingNumbers.forEach((m) => console.error(`    - ${m}`));
          totalCaseFails++;
        }
      }
    }
  }

  console.log(`\nTotal fallos en casos clínicos: ${totalCaseFails}`);
  if (totalCaseFails > 0) process.exit(1);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
