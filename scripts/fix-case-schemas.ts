import fs from 'node:fs';
import path from 'node:path';

// 1. casesTnTemprano
{
  const file = path.resolve('scripts/primera-ola/casesTnTemprano.ts');
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\/\*[\s\S]*?\*\//, '').replace('export const casesTnTemprano = ', '').trim();
  if (content.endsWith(';')) content = content.slice(0, -1);
  const cases = JSON.parse(content);

  // Case #7
  cases[7].trial_dois = ['10.1016/S0140-6736(18)33137-4'];
  // Case #8
  cases[8].trial_dois = ['10.1016/S0140-6736(18)33137-4'];
  // Case #17
  if (cases[17].drugs_used && !cases[17].drug_names) {
    cases[17].drug_names = cases[17].drugs_used;
    delete cases[17].drugs_used;
  }
  // Case #19
  cases[19].trial_dois = ['10.1016/S1470-2045(18)30111-6'];

  fs.writeFileSync(file, `/**\n * 20 Casos Ancla para casesTnTemprano\n */\n\nexport const casesTnTemprano = ${JSON.stringify(cases, null, 2)};\n`, 'utf8');
  console.log('Fixed casesTnTemprano');
}

// 2. casesRhMetastasico
{
  const file = path.resolve('scripts/primera-ola/casesRhMetastasico.ts');
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\/\*[\s\S]*?\*\//, '').replace('export const casesRhMetastasico = ', '').trim();
  if (content.endsWith(';')) content = content.slice(0, -1);
  const cases = JSON.parse(content);

  // Case #15
  cases[15].trial_dois = ['10.1056/NEJMoa1109653'];

  fs.writeFileSync(file, `/**\n * 20 Casos Ancla para casesRhMetastasico\n */\n\nexport const casesRhMetastasico = ${JSON.stringify(cases, null, 2)};\n`, 'utf8');
  console.log('Fixed casesRhMetastasico');
}

// 3. casesHer2Metastasico
{
  const file = path.resolve('scripts/primera-ola/casesHer2Metastasico.ts');
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\/\*[\s\S]*?\*\//, '').replace('export const casesHer2Metastasico = ', '').trim();
  if (content.endsWith(';')) content = content.slice(0, -1);
  const cases = JSON.parse(content);

  // Case #10
  cases[10].trial_dois = ['10.1056/NEJMoa1914609'];
  // Case #11
  cases[11].trial_dois = ['10.1056/NEJMoa1914609'];

  fs.writeFileSync(file, `/**\n * 20 Casos Ancla para casesHer2Metastasico\n */\n\nexport const casesHer2Metastasico = ${JSON.stringify(cases, null, 2)};\n`, 'utf8');
  console.log('Fixed casesHer2Metastasico');
}

// 4. casesTnMetastasico
{
  const file = path.resolve('scripts/primera-ola/casesTnMetastasico.ts');
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/\/\*[\s\S]*?\*\//, '').replace('export const casesTnMetastasico = ', '').trim();
  if (content.endsWith(';')) content = content.slice(0, -1);
  const cases = JSON.parse(content);

  cases[2].trial_dois = ['10.1016/S0140-6736(20)32531-9'];
  cases[12].trial_dois = ['10.1056/NEJMoa2028485'];
  cases[13].trial_dois = ['10.1056/NEJMoa2028485'];
  cases[14].trial_dois = ['10.1056/NEJMoa2028485'];
  cases[18].trial_dois = ['10.1038/s41591-018-0009-7'];
  cases[19].trial_dois = ['10.1056/NEJMoa2028485'];

  fs.writeFileSync(file, `/**\n * 20 Casos Ancla para casesTnMetastasico\n */\n\nexport const casesTnMetastasico = ${JSON.stringify(cases, null, 2)};\n`, 'utf8');
  console.log('Fixed casesTnMetastasico');
}
