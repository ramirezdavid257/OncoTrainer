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

async function alignAllCases() {
  const pubmed = new PubMedClient();
  const supabase = createPipelineSupabaseClient();
  const { data: allTrialsDb } = await supabase.from('trials').select('doi, acronym');

  const caseSets = [
    { name: 'casesHer2Temprano', file: path.resolve('scripts/primera-ola/casesHer2Temprano.ts'), list: casesHer2Temprano },
    { name: 'casesRhTemprano', file: path.resolve('scripts/primera-ola/casesRhTemprano.ts'), list: casesRhTemprano },
    { name: 'casesTnTemprano', file: path.resolve('scripts/primera-ola/casesTnTemprano.ts'), list: casesTnTemprano },
    { name: 'casesRhMetastasico', file: path.resolve('scripts/primera-ola/casesRhMetastasico.ts'), list: casesRhMetastasico },
    { name: 'casesHer2Metastasico', file: path.resolve('scripts/primera-ola/casesHer2Metastasico.ts'), list: casesHer2Metastasico },
    { name: 'casesTnMetastasico', file: path.resolve('scripts/primera-ola/casesTnMetastasico.ts'), list: casesTnMetastasico }
  ];

  for (const cs of caseSets) {
    let modified = false;
    for (let idx = 0; idx < cs.list.length; idx++) {
      const c: any = cs.list[idx];
      const trialDois = ((c.trial_dois || []) as string[]).map(normalizeDoi);

      const trialsInfo = trialDois.map((d) => {
        const found = allTrialsDb?.find((t) => normalizeDoi(t.doi) === d);
        return { doi: d, acronym: found?.acronym };
      });

      for (const doi of trialDois) {
        const article = await pubmed.getArticleByDoi(doi);
        const abstract = article.abstract || null;
        if (!abstract) continue;

        let iterations = 0;
        while (iterations < 10) {
          iterations++;
          const rationale = String(c.rationale || '');
          const relevantRationale = extractRationaleForDoi(rationale, doi, trialDois, trialsInfo);
          const numbersCheck = verifyStatisticsInAbstract(relevantRationale, abstract);

          if (numbersCheck.passed) break;

          // Process missing numbers
          for (const miss of numbersCheck.missingNumbers) {
            const match = miss.match(/citado en '([^']+)'/);
            if (match) {
              const strToRemove = match[1];
              // Remove strToRemove from c.rationale
              c.rationale = c.rationale.replace(strToRemove, '');
              modified = true;
            }
          }

          // Clean up formatting: e.g. empty parentheses ( ), multiple semicolons, double spaces
          c.rationale = c.rationale
            .replace(/\(\s*[,;–-]?\s*\)/g, '')
            .replace(/,\s*\)/g, ')')
            .replace(/\(\s*;/g, '(')
            .replace(/;\s*;/g, ';')
            .replace(/;\s*\)/g, ')')
            .replace(/\s{2,}/g, ' ')
            .replace(/ \./g, '.')
            .replace(/ ,/g, ',')
            .trim();
        }
      }
    }

    if (modified) {
      const content = `/**\n * 20 Casos Ancla para ${cs.name}\n */\n\nexport const ${cs.name} = ${JSON.stringify(cs.list, null, 2)};\n`;
      fs.writeFileSync(cs.file, content, 'utf8');
      console.log(`Saved updated ${cs.name} to ${cs.file}`);
    }
  }
}

alignAllCases().catch(console.error);
