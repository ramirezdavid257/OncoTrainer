import {
  trialsHer2Temprano,
  trialsRhTemprano,
  trialsTnTemprano,
  trialsRhMetastasico,
  trialsHer2Metastasico,
  trialsTnMetastasico
} from './primera-ola/trialsCatalog';

import { casesHer2Temprano } from './primera-ola/casesHer2Temprano';
import { casesRhTemprano } from './primera-ola/casesRhTemprano';
import { casesTnTemprano } from './primera-ola/casesTnTemprano';
import { casesRhMetastasico } from './primera-ola/casesRhMetastasico';
import { casesHer2Metastasico } from './primera-ola/casesHer2Metastasico';
import { casesTnMetastasico } from './primera-ola/casesTnMetastasico';
import { normalizeDoi } from '../pipeline/src/importer/importer';

const scenarios = [
  { name: 'her2-temprano', trials: trialsHer2Temprano, cases: casesHer2Temprano },
  { name: 'rh-temprano', trials: trialsRhTemprano, cases: casesRhTemprano },
  { name: 'tn-temprano', trials: trialsTnTemprano, cases: casesTnTemprano },
  { name: 'rh-metastasico', trials: trialsRhMetastasico, cases: casesRhMetastasico },
  { name: 'her2-metastasico', trials: trialsHer2Metastasico, cases: casesHer2Metastasico },
  { name: 'tn-metastasico', trials: trialsTnMetastasico, cases: casesTnMetastasico }
];

let errors = 0;
for (const sc of scenarios) {
  const trialDois = new Set(sc.trials.map((t: any) => normalizeDoi(t.doi)));
  sc.cases.forEach((c: any, idx: number) => {
    const caseDois = ((c.trial_dois || []) as string[]).map(normalizeDoi);
    for (const d of caseDois) {
      if (!trialDois.has(d)) {
        console.error(`[ERROR] Scenario ${sc.name} Case #${idx} '${c.title}' cites DOI '${d}' which is NOT in ${sc.name}'s trial catalog!`);
        errors++;
      }
    }
  });
}

console.log(`\nTotal DOI mismatches against local scenario catalog: ${errors}`);
if (errors > 0) process.exit(1);
