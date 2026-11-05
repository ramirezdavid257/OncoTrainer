import * as fs from 'fs';

const data = JSON.parse(fs.readFileSync('scripts/detailed-19-pieces.json', 'utf8'));

console.log('=== ABSTRACT SNAPSHOTS FOR THE 16 PIECES ===');
for (const item of data) {
  if (item.question.status === 'auto_verified') continue;
  console.log(`\n======================================================`);
  console.log(`Question [${item.question.id.slice(0, 8)}] (${item.question.scenarios?.slug}): ${item.question.title}`);
  for (const t of item.trials) {
    console.log(`\nTrial: ${t.acronym} (${t.doi})`);
    console.log(`Abstract: ${t.abstract_snapshot || t.key_results || 'NO SNAPSHOT'}`);
  }
}
