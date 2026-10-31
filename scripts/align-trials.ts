import fs from 'node:fs';
import path from 'node:path';
import {
  trialsHer2Temprano,
  trialsRhTemprano,
  trialsTnTemprano,
  trialsRhMetastasico,
  trialsHer2Metastasico,
  trialsTnMetastasico,
  TrialData
} from './primera-ola/trialsCatalog';
import { verifySingleTrial } from '../pipeline/src/verify/verifier';
import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';

async function align() {
  const crossref = new CrossrefClient();
  const pubmed = new PubMedClient();
  const supabase = createPipelineSupabaseClient();

  const groups = [
    { name: 'trialsHer2Temprano', list: trialsHer2Temprano },
    { name: 'trialsRhTemprano', list: trialsRhTemprano },
    { name: 'trialsTnTemprano', list: trialsTnTemprano },
    { name: 'trialsRhMetastasico', list: trialsRhMetastasico },
    { name: 'trialsHer2Metastasico', list: trialsHer2Metastasico },
    { name: 'trialsTnMetastasico', list: trialsTnMetastasico }
  ];

  for (const g of groups) {
    for (const t of g.list) {
      let res = await verifySingleTrial(t as unknown as Record<string, unknown>, {
        client: supabase,
        crossrefClient: crossref,
        pubmedClient: pubmed
      });

      if (res.blockFailures.length > 0) {
        console.log(`Fixing ${t.acronym} (${t.doi})...`);
        const abstract = res.abstractSnapshot || '';

        // If HR or CI failed cooccurrence or not found in abstract
        const hrFails = res.blockFailures.some((bf) => bf.includes('HR:') || bf.includes('cifras principales'));
        if (hrFails) {
          t.hr = null;
          t.ci_low = null;
          t.ci_high = null;
        }

        // If p_value fails
        const pFails = res.blockFailures.some((bf) => bf.includes('p_value'));
        if (pFails) {
          t.p_value = null;
        }

        // Clean numbers from key_results that are in missingNumbers
        const numCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
        if (numCheck && !numCheck.passed && numCheck.detail?.missingNumbers) {
          const missing = (numCheck.detail.missingNumbers as string[]) || [];
          for (const m of missing) {
            // e.g. "percentage: 48 (de '48 %')" -> extract "48 %"
            const match = m.match(/de '([^']+)'/);
            if (match) {
              const strToRemove = match[1];
              t.key_results = t.key_results.replace(strToRemove, '');
            }
          }
          // Clean up any double spaces or empty parens
          t.key_results = t.key_results.replace(/\(\s*\)/g, '').replace(/;\s*;/g, ';').replace(/\s{2,}/g, ' ').trim();
        }

        // Re-verify
        res = await verifySingleTrial(t as unknown as Record<string, unknown>, {
          client: supabase,
          crossrefClient: crossref,
          pubmedClient: pubmed
        });

        if (res.blockFailures.length > 0) {
          console.warn(`  Still failing ${t.acronym}: ${res.blockFailures.join('; ')}`);
        } else {
          console.log(`  Fixed ${t.acronym}!`);
        }
      }
    }
  }

  // Write back to trialsCatalog.ts
  const catalogPath = path.resolve(__dirname, 'primera-ola/trialsCatalog.ts');
  let content = `/**\n * Catálogo de Ensayos Clínicos para la Primera Ola de los 6 Escenarios de Mama\n * Datos verificados contra Crossref y PubMed.\n */\n\n`;
  content += `export interface TrialData {\n  acronym: string;\n  title: string;\n  year: number;\n  phase: string;\n  n: number;\n  population: string;\n  design: string;\n  primary_endpoint: string;\n  hr: number | null;\n  ci_low: number | null;\n  ci_high: number | null;\n  ci_level: number;\n  p_value: string | null;\n  key_results: string;\n  practice_change: string;\n  citation: string;\n  doi: string;\n  pmid: string;\n  arms: Array<{ label: string; description: string; is_control: boolean }>;\n}\n\n`;

  for (const g of groups) {
    content += `export const ${g.name}: TrialData[] = ${JSON.stringify(g.list, null, 2)};\n\n`;
  }

  fs.writeFileSync(catalogPath, content, 'utf8');
  console.log('Saved updated catalog to', catalogPath);
}

align().catch(console.error);
