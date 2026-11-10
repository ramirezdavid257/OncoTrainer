import fs from 'node:fs';

const lines = fs.readFileSync('C:/Users/David Ramirez/.gemini/antigravity/brain/99f988d8-06ed-4a67-99d0-244cbba5457a/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  if (l.includes('USER_INPUT') && (l.includes('repo') || l.includes('git') || l.includes('GitHub') || l.includes('remoto'))) {
    console.log(i, l);
  }
}
