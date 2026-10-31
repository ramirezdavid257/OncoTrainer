import fs from 'node:fs';
import path from 'node:path';
import { validateAgainstSchema } from '../pipeline/src/validate/schemaValidator';

import { casesHer2Temprano } from './primera-ola/casesHer2Temprano';
import { casesRhTemprano } from './primera-ola/casesRhTemprano';
import { casesTnTemprano } from './primera-ola/casesTnTemprano';
import { casesRhMetastasico } from './primera-ola/casesRhMetastasico';
import { casesHer2Metastasico } from './primera-ola/casesHer2Metastasico';
import { casesTnMetastasico } from './primera-ola/casesTnMetastasico';

const schemaPath = path.resolve('pipeline/schemas/caso_clinico.schema.json');
const sets = [
  { name: 'casesHer2Temprano', cases: casesHer2Temprano },
  { name: 'casesRhTemprano', cases: casesRhTemprano },
  { name: 'casesTnTemprano', cases: casesTnTemprano },
  { name: 'casesRhMetastasico', cases: casesRhMetastasico },
  { name: 'casesHer2Metastasico', cases: casesHer2Metastasico },
  { name: 'casesTnMetastasico', cases: casesTnMetastasico }
];

let totalSchemaErrors = 0;
for (const s of sets) {
  s.cases.forEach((c: any, idx: number) => {
    const val = validateAgainstSchema(schemaPath, c);
    if (!val.valid) {
      console.error(`[SCHEMA ERROR] ${s.name} #${idx} '${c.title}':`);
      val.errors.forEach(e => console.error(`  - ${e}`));
      totalSchemaErrors++;
    }
    // Also check clinical rules: trial_dois must have at least 1 item
    if (!c.trial_dois || c.trial_dois.length === 0) {
      console.error(`[CLINICAL RULE ERROR] ${s.name} #${idx} '${c.title}': trial_dois is empty!`);
      totalSchemaErrors++;
    }
    if (!c.drug_names || !Array.isArray(c.drug_names)) {
      console.error(`[CLINICAL RULE ERROR] ${s.name} #${idx} '${c.title}': drug_names is missing or not array!`);
      totalSchemaErrors++;
    }
  });
}

console.log(`\nTotal schema/rule errors: ${totalSchemaErrors}`);
if (totalSchemaErrors > 0) process.exit(1);
