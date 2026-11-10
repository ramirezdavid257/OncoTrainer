import fs from 'node:fs';

const dirs = ['onco-app', 'onco-v2', 'OncoApp', 'OncoGuide', 'OncoSynthesis', 'impacto-pcr'];
for (const dir of dirs) {
  const cfg = 'C:/Users/David Ramirez/.gemini/antigravity/scratch/' + dir + '/.git/config';
  if (fs.existsSync(cfg)) {
    console.log('=== ' + dir + ' ===');
    console.log(fs.readFileSync(cfg, 'utf8'));
  }
}
