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
import { normalizeDoi } from '../pipeline/src/importer/importer';

// 1. Add KEYNOTE-522 (pCR) to trialsRhTemprano if missing
const keynote522 = trialsTnTemprano.find(t => normalizeDoi(t.doi) === '10.1056/nejmoa1910549');
if (keynote522 && !trialsRhTemprano.some(t => normalizeDoi(t.doi) === '10.1056/nejmoa1910549')) {
  trialsRhTemprano.push(keynote522);
  console.log('Added KEYNOTE-522 (pCR) to trialsRhTemprano');
}

// 2. Add OlympiA to trialsTnTemprano if missing
const olympia = trialsRhTemprano.find(t => normalizeDoi(t.doi) === '10.1056/nejmoa2105215');
if (olympia && !trialsTnTemprano.some(t => normalizeDoi(t.doi) === '10.1056/nejmoa2105215')) {
  trialsTnTemprano.push(olympia);
  console.log('Added OlympiA to trialsTnTemprano');
}

// 3. Add OlympiAD, EMBRACA, DESTINY-Breast04 to trialsTnMetastasico if missing
const olympiad = trialsRhMetastasico.find(t => normalizeDoi(t.doi) === '10.1056/nejmoa1706450');
if (olympiad && !trialsTnMetastasico.some(t => normalizeDoi(t.doi) === '10.1056/nejmoa1706450')) {
  trialsTnMetastasico.push(olympiad);
  console.log('Added OlympiAD to trialsTnMetastasico');
}

const embraca = trialsRhMetastasico.find(t => normalizeDoi(t.doi) === '10.1056/nejmoa1802905');
if (embraca && !trialsTnMetastasico.some(t => normalizeDoi(t.doi) === '10.1056/nejmoa1802905')) {
  trialsTnMetastasico.push(embraca);
  console.log('Added EMBRACA to trialsTnMetastasico');
}

const db04 = trialsRhMetastasico.find(t => normalizeDoi(t.doi) === '10.1056/nejmoa2203690');
if (db04 && !trialsTnMetastasico.some(t => normalizeDoi(t.doi) === '10.1056/nejmoa2203690')) {
  trialsTnMetastasico.push(db04);
  console.log('Added DESTINY-Breast04 to trialsTnMetastasico');
}

// Write back to trialsCatalog.ts
const groups = [
  { name: 'trialsHer2Temprano', list: trialsHer2Temprano },
  { name: 'trialsRhTemprano', list: trialsRhTemprano },
  { name: 'trialsTnTemprano', list: trialsTnTemprano },
  { name: 'trialsRhMetastasico', list: trialsRhMetastasico },
  { name: 'trialsHer2Metastasico', list: trialsHer2Metastasico },
  { name: 'trialsTnMetastasico', list: trialsTnMetastasico }
];

const catalogPath = path.resolve(__dirname, 'primera-ola/trialsCatalog.ts');
let content = `/**\n * Catálogo de Ensayos Clínicos para la Primera Ola de los 6 Escenarios de Mama\n * Datos verificados contra Crossref y PubMed.\n */\n\n`;
content += `export interface TrialData {\n  acronym: string;\n  title: string;\n  year: number;\n  phase: string;\n  n: number;\n  population: string;\n  design: string;\n  primary_endpoint: string;\n  hr: number | null;\n  ci_low: number | null;\n  ci_high: number | null;\n  ci_level: number;\n  p_value: string | null;\n  key_results: string;\n  practice_change: string;\n  citation: string;\n  doi: string;\n  pmid: string;\n  arms: Array<{ label: string; description: string; is_control: boolean }>;\n}\n\n`;

for (const g of groups) {
  content += `export const ${g.name}: TrialData[] = ${JSON.stringify(g.list, null, 2)};\n\n`;
}

fs.writeFileSync(catalogPath, content, 'utf8');
console.log('Saved updated catalog to', catalogPath);
