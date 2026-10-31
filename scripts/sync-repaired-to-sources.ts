import fs from 'node:fs';
import path from 'node:path';
import { TRIAL_REPAIRS, QUESTION_REPAIRS } from './repair-broken-pieces';

const dir = path.resolve('scripts/primera-ola');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts'));

let totalReplacements = 0;

for (const file of files) {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  let fileReplacements = 0;

  for (const t of TRIAL_REPAIRS) {
    if (content.includes(t.before)) {
      content = content.replace(t.before, t.after);
      fileReplacements++;
      totalReplacements++;
    }
  }

  for (const q of QUESTION_REPAIRS) {
    if (q.vignette && content.includes(q.vignette.before)) {
      content = content.replace(q.vignette.before, q.vignette.after);
      fileReplacements++;
      totalReplacements++;
    }
    if (q.rationale && content.includes(q.rationale.before)) {
      content = content.replace(q.rationale.before, q.rationale.after);
      fileReplacements++;
      totalReplacements++;
    }
    if (q.options) {
      for (const opt of q.options) {
        if (content.includes(opt.before)) {
          content = content.replace(opt.before, opt.after);
          fileReplacements++;
          totalReplacements++;
        }
      }
    }
  }

  if (fileReplacements > 0) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${fileReplacements} strings in ${file}`);
  }
}

console.log(`Total source file replacements: ${totalReplacements}`);
