import fs from 'node:fs';
import path from 'node:path';

const sets = [
  { name: 'casesTnTemprano', file: path.resolve('scripts/primera-ola/casesTnTemprano.ts'), indices: [13, 16, 17] },
  { name: 'casesRhMetastasico', file: path.resolve('scripts/primera-ola/casesRhMetastasico.ts'), indices: [5, 10, 11, 17, 18] },
  { name: 'casesHer2Metastasico', file: path.resolve('scripts/primera-ola/casesHer2Metastasico.ts'), indices: [13] },
  { name: 'casesTnMetastasico', file: path.resolve('scripts/primera-ola/casesTnMetastasico.ts'), indices: [15, 16] }
];

for (const s of sets) {
  let content = fs.readFileSync(s.file, 'utf8');
  content = content.replace(/\/\*[\s\S]*?\*\//, '').replace(`export const ${s.name} = `, '').trim();
  if (content.endsWith(';')) content = content.slice(0, -1);
  const cases = JSON.parse(content);

  for (const idx of s.indices) {
    const c = cases[idx];
    if (!c.vignette.toLowerCase().includes('paciente') && !c.vignette.toLowerCase().includes('mama')) {
      c.vignette = c.vignette.replace(/^Mujer de (\d+)/, 'Paciente de $1 años con cáncer de mama');
      if (!c.vignette.includes('Paciente')) {
        c.vignette = `Paciente con cáncer de mama: ${c.vignette}`;
      }
    }
  }

  fs.writeFileSync(s.file, `/**\n * 20 Casos Ancla para ${s.name}\n */\n\nexport const ${s.name} = ${JSON.stringify(cases, null, 2)};\n`, 'utf8');
  console.log(`Updated ${s.name}`);
}
