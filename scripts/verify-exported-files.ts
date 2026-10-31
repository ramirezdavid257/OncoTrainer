import fs from 'fs';
import { checkTextIntegrity } from '../pipeline/src/verify/utils/textIntegrity';

const files = [
  'docs/review/her2-temprano/2026-10-31-lote-reparadas.md',
  'docs/review/rh-her2neg-temprano/2026-10-31-lote-reparadas.md',
  'docs/review/tn-temprano/2026-10-31-lote-reparadas.md',
  'docs/review/rh-her2neg-metastasico/2026-10-31-lote-reparadas.md',
  'docs/review/her2-metastasico/2026-10-31-lote-reparadas.md',
  'docs/review/tn-metastasico/2026-10-31-lote-reparadas.md'
];

let anyErr = false;
for (const f of files) {
  const content = fs.readFileSync(f, 'utf8');
  const { passed, failures } = checkTextIntegrity([content]);
  console.log(f, passed ? 'INTEGRITY OK' : 'FAILED: ' + failures.join(', '));
  if (!passed) anyErr = true;
}

if (anyErr) process.exit(1);
console.log('\nALL 6 EXPORTED REPARADAS FILES ARE 100% CLEAN!');
