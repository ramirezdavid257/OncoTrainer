import { casesHer2Temprano } from './primera-ola/casesHer2Temprano';
import { casesRhTemprano } from './primera-ola/casesRhTemprano';
import { casesTnTemprano } from './primera-ola/casesTnTemprano';
import { casesRhMetastasico } from './primera-ola/casesRhMetastasico';
import { casesHer2Metastasico } from './primera-ola/casesHer2Metastasico';
import { casesTnMetastasico } from './primera-ola/casesTnMetastasico';

const sets = [
  { name: 'casesHer2Temprano', cases: casesHer2Temprano },
  { name: 'casesRhTemprano', cases: casesRhTemprano },
  { name: 'casesTnTemprano', cases: casesTnTemprano },
  { name: 'casesRhMetastasico', cases: casesRhMetastasico },
  { name: 'casesHer2Metastasico', cases: casesHer2Metastasico },
  { name: 'casesTnMetastasico', cases: casesTnMetastasico }
];

let fails = 0;
for (const s of sets) {
  s.cases.forEach((c: any, idx: number) => {
    const fullEnunciado = `${c.vignette || ''} ${c.stem || ''}`.toLowerCase();
    const mentionsTier =
      fullEnunciado.includes('tier 1') ||
      fullEnunciado.includes('tier 2') ||
      fullEnunciado.includes('tier 3') ||
      fullEnunciado.includes('recursos optimos') ||
      fullEnunciado.includes('recursos óptimos') ||
      fullEnunciado.includes('recursos intermedios') ||
      fullEnunciado.includes('recursos limitados') ||
      fullEnunciado.includes('recursos restringidos') ||
      fullEnunciado.includes('contexto');

    const mentionsScenario =
      fullEnunciado.includes('mama') ||
      fullEnunciado.includes('her2') ||
      fullEnunciado.includes('carcinoma') ||
      fullEnunciado.includes('paciente') ||
      fullEnunciado.includes('cancer') ||
      fullEnunciado.includes('cáncer');

    if (!mentionsTier || !mentionsScenario) {
      console.error(`[FAIL] ${s.name} #${idx} '${c.title}': tier=${mentionsTier}, scenario=${mentionsScenario}`);
      fails++;
    }
  });
}

console.log(`\nTotal cases failing scenario_and_tier_in_stem: ${fails}`);
if (fails > 0) process.exit(1);
