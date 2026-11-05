import * as fs from 'fs';

const data = JSON.parse(fs.readFileSync('scripts/detailed-19-pieces.json', 'utf8'));

console.log('=== SUMMARY OF THE 19 PIECES ===');
for (const item of data) {
  const q = item.question;
  const ev = item.events.find((e: any) => e.verdict === 'regen' || (e.note && e.note.includes('Instrucciones')) || (e.note && e.note.includes('reversión')));
  console.log(`\n--------------------------------------------------`);
  console.log(`[${q.status.toUpperCase()}] ID: ${q.id.slice(0, 8)} | v${q.version} | Scenario: ${q.scenarios?.slug} | Tier: ${q.tier}`);
  console.log(`Title: ${q.title}`);
  console.log(`Guideline: ${q.guideline_ref}`);
  console.log(`Trials: ${item.trials.map((t: any) => t?.acronym).join(', ')}`);
  console.log(`Review Note: ${ev?.note || 'None'}`);
}
