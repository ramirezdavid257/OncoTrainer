import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import {
  verifyTextEfficacySentenceBySentence,
  CatalogTrialEntry
} from '../src/verify/utils/numbersExtractor';
import { checkTextIntegrity } from '../src/verify/utils/textIntegrity';

describe('Regresión Auditoría Cifras 2026-11-01 - 10 Piezas Críticas', () => {
  function loadCachedAbstractByDoi(doi: string): string {
    const dir = path.resolve(__dirname, '../.cache/pubmed');
    const files = fs.readdirSync(dir);
    const target = doi.toLowerCase().replace(/[^a-z0-9]/g, '_');
    const matched = files.find((f) => f.toLowerCase().replace(/[^a-z0-9]/g, '_').startsWith(target));
    if (!matched) {
      throw new Error(`Abstract no encontrado en cache para DOI: ${doi}`);
    }
    const raw = fs.readFileSync(path.join(dir, matched), 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed.abstract || '';
  }

  const catalog: CatalogTrialEntry[] = [
    {
      id: 'right-choice',
      acronym: 'RIGHT Choice',
      doi: '10.1200/JCO.24.00144',
      abstract_snapshot: loadCachedAbstractByDoi('10.1200/JCO.24.00144')
    },
    {
      id: 'emerald',
      acronym: 'EMERALD',
      doi: '10.1200/JCO.22.00338',
      abstract_snapshot: loadCachedAbstractByDoi('10.1200/JCO.22.00338')
    },
    {
      id: 'tropics-02',
      acronym: 'TROPiCS-02',
      doi: '10.1200/JCO.22.01002',
      abstract_snapshot: loadCachedAbstractByDoi('10.1200/JCO.22.01002')
    },
    {
      id: 'gbg-26',
      acronym: 'GBG 26',
      doi: '10.1200/JCO.2008.19.6618',
      abstract_snapshot: loadCachedAbstractByDoi('10.1200/JCO.2008.19.6618')
    },
    {
      id: 'keynote-355',
      acronym: 'KEYNOTE-355',
      doi: '10.1056/nejmoa2202809',
      abstract_snapshot: loadCachedAbstractByDoi('10.1056/nejmoa2202809')
    },
    {
      id: 'tropion-breast01',
      acronym: 'TROPION-Breast01',
      doi: '10.1200/JCO.24.00920',
      abstract_snapshot: loadCachedAbstractByDoi('10.1200/JCO.24.00920')
    },
    {
      id: 'db-03',
      acronym: 'DESTINY-Breast03',
      doi: '10.1056/NEJMoa2115022',
      abstract_snapshot: loadCachedAbstractByDoi('10.1056/NEJMoa2115022')
    },
    {
      id: 'db-03-os',
      acronym: 'DESTINY-Breast03 (OS)',
      doi: '10.1016/S0140-6736(22)02420-5',
      abstract_snapshot: loadCachedAbstractByDoi('10.1016/S0140-6736(22)02420-5')
    }
  ];

  // 1. Caso 642d333b (opción E)
  it('1. 642d333b (opción E): falla antes con 24.0 vs 12.3 y HR 0.54; pasa con 21.8 vs 12.8 y HR 0.61', () => {
    const uncorrected =
      'En el ensayo RIGHT Choice, el triplete endocrino ribociclib + goserelina + letrozol duplicó la supervivencia libre de progresión frente a poliquimioterapia combinada (24.0 vs 12.3 meses; HR 0.54) con mucho mejor perfil de tolerabilidad.';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'opción E'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.missingNumber === '24.0' || f.missingNumber === '0.54')).toBe(true);

    const corrected =
      'En el ensayo RIGHT Choice, el triplete endocrino ribociclib + goserelina + letrozol prolongó significativamente la supervivencia libre de progresión frente a poliquimioterapia combinada (21.8 vs 12.8 meses; HR 0.61; IC 95 % 0.43–0.87; p = 0.003) con mucho mejor perfil de tolerabilidad.';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'opción E'
    });
    expect(resPass.passed).toBe(true);
  });

  // 2. Caso 17ebf7f2
  it('2. 17ebf7f2: falla antes con 24.0 meses vs 12.3 meses, HR 0.54, p = 0.0007; pasa después con cifras del abstract', () => {
    const uncorrected =
      'En el ensayo clínico aleatorizado fase II RIGHT Choice, la combinación de ribociclib más letrozol y goserelina demostró prolongar de forma estadísticamente significativa la mediana de PFS a casi el doble (24.0 meses vs 12.3 meses; HR 0.54; p = 0.0007) con mucho menor toxicidad.';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'opción B'
    });
    expect(resFail.passed).toBe(false);

    const corrected =
      'En el ensayo clínico aleatorizado fase II RIGHT Choice, la combinación de ribociclib más letrozol y goserelina demostró prolongar de forma estadísticamente significativa la mediana de PFS (21.8 vs 12.8 meses; HR 0.61; IC 95 % 0.43–0.87; p = 0.003) con mucho menor toxicidad.';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'opción B'
    });
    expect(resPass.passed).toBe(true);
  });

  // 3. Caso 847a41c0
  it('3. 847a41c0: falla antes con 26.8 % vs 8.2 %; pasa después con HR 0.55 y p = 0.0005', () => {
    const uncorrected =
      'En el ensayo EMERALD, elacestrant demostró superioridad frente a la terapia endocrina estándar en pacientes con mutación de ESR1 previamente tratadas con inhibidores de CDK4/6 (PFS a 12 meses 26.8 % vs 8.2 %; HR 0.55; p = 0.0005).';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.missingNumber === '26.8' || f.missingNumber === '8.2')).toBe(true);

    const corrected =
      'En el ensayo EMERALD, elacestrant demostró superioridad frente a la terapia endocrina estándar en pacientes con mutación de ESR1 previamente tratadas con inhibidores de CDK4/6 (HR 0.55; IC 95 % 0.39–0.77; p = 0.0005).';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resPass.passed).toBe(true);
  });

  // 4. Caso cae31eeb
  it('4. cae31eeb: falla antes con SG 14.4 vs 11.2 y ensayo no registrado KEYNOTE-B49; pasa después', () => {
    const uncorrected =
      'En el ensayo TROPiCS-02, sacituzumab govitecan demostró beneficio frente a quimioterapia en mediana de PFS (5.5 meses vs 4.0 meses; HR 0.66; p = 0.0003) y de la supervivencia global (14.4 meses vs 11.2 meses; HR 0.79; p = 0.020). Como contraste clínico, el ensayo KEYNOTE-B49 no demostró mejoría en supervivencia global (HR 1.04).';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.errorMessages.some((m) => m.includes('14.4') || m.includes('KEYNOTE-B49'))).toBe(true);

    const corrected =
      'En el ensayo TROPiCS-02, sacituzumab govitecan demostró beneficio frente a quimioterapia en mediana de PFS (5.5 meses vs 4.0 meses; HR 0.66; IC 95 % 0.53–0.83; p = 0.0003).';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resPass.passed).toBe(true);
  });

  // 5. Caso c53b0c10
  it('5. c53b0c10: falla antes con p = 0.0001 en GBG 26; pasa después con p = 0.0338', () => {
    const uncorrected =
      'En el ensayo GBG 26, el mantenimiento de trastuzumab prolongó significativamente el tiempo hasta la progresión (8.2 meses vs 5.6 meses; HR 0.69; p = 0.0001).';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.missingNumber === '0.0001')).toBe(true);

    const corrected =
      'En el ensayo GBG 26, el mantenimiento de trastuzumab prolongó significativamente el tiempo hasta la progresión (8.2 meses vs 5.6 meses; HR 0.69; IC 95 % 0.48–0.97; p = 0.0338).';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resPass.passed).toBe(true);
  });

  // 6. Caso 423d4882
  it('6. 423d4882: falla antes con p = 0.0093 en KEYNOTE-355; pasa después con p bilateral = 0.0185', () => {
    const uncorrected =
      'En el ensayo KEYNOTE-355, la supervivencia global se prolongó significativamente con pembrolizumab en pacientes con PD-L1 CPS ≥10 (23.0 meses vs 16.1 meses; hazard ratio para muerte 0.73; p = 0.0093).';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.missingNumber === '0.0093')).toBe(true);

    const corrected =
      'En el ensayo KEYNOTE-355, la supervivencia global se prolongó significativamente con pembrolizumab en pacientes con PD-L1 CPS ≥10 (23.0 meses vs 16.1 meses; hazard ratio para muerte 0.73; p bilateral = 0.0185).';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resPass.passed).toBe(true);
  });

  // 7. Caso 83487f24
  it('7. 83487f24: falla antes con p = 0.0093 en KEYNOTE-355; pasa después con p bilateral = 0.0185', () => {
    const uncorrected =
      'En el ensayo clínico de fase III KEYNOTE-355, pembrolizumab prolongó la supervivencia global mediana a 23.0 meses frente a 16.1 meses en pacientes con PD-L1 CPS ≥10 (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093).';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.missingNumber === '0.0093')).toBe(true);

    const corrected =
      'En el ensayo clínico de fase III KEYNOTE-355, pembrolizumab prolongó la supervivencia global mediana a 23.0 meses frente a 16.1 meses en pacientes con PD-L1 CPS ≥10 (HR 0.73; IC 95 % 0.55–0.95; p bilateral = 0.0185).';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      fieldLabel: 'justificación'
    });
    expect(resPass.passed).toBe(true);
  });

  // 8. Ensayo a3941e85 (TROPION-Breast01)
  it('8. a3941e85 (TROPION-Breast01): falla antes con 6.9 vs 4.9 meses ausentes; pasa después con HR 0.63 y TRAEs', () => {
    const uncorrected =
      'La mediana de PFS fue significativamente superior con Dato-DXd (6.9 meses vs 4.9 meses con quimioterapia; HR 0.63; IC 95 % 0.52–0.76; p < 0.0001). Menor tasa de eventos adversos grado ≥3 relacionados con el tratamiento (20.8 % vs 44.7 %).';
    const resFail = verifyTextEfficacySentenceBySentence(uncorrected, {
      catalogTrials: catalog,
      linkedDois: ['10.1200/jco.24.00920'],
      fieldLabel: 'resultados clave'
    });
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.missingNumber === '6.9' || f.missingNumber === '4.9')).toBe(true);

    const corrected =
      'Dato-DXd redujo significativamente el riesgo de progresión o muerte frente a quimioterapia (PFS HR 0.63; IC 95 % 0.52–0.76; p < 0.0001). Para SG, con datos inmaduros, se observó HR 0.84 (IC 95 % 0.62–1.14). La tasa de eventos adversos grado ≥3 relacionados con el tratamiento fue de 20.8 % vs 44.7 %.';
    const resPass = verifyTextEfficacySentenceBySentence(corrected, {
      catalogTrials: catalog,
      linkedDois: ['10.1200/jco.24.00920'],
      fieldLabel: 'resultados clave'
    });
    expect(resPass.passed).toBe(true);
  });

  // 9. Ensayo 498a2246 (DESTINY-Breast03 OS, texto roto)
  it('9. 498a2246: text_integrity detecta "del en el" y "vs ;"; pasa tras corregir', () => {
    const broken =
      'T-DXd demostró una reducción estadísticamente significativa del en el riesgo de muerte en comparación con T-DM1 (supervivencia global a 2 años vs ; HR 0.64; IC 95 % 0.47–0.87; p = 0.0037), consolidando la mediana de PFS en 28.8 meses vs 6.8 meses.';
    const resFail = checkTextIntegrity([broken]);
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.includes('del en el') || f.includes('vs ;'))).toBe(true);

    const repaired =
      'T-DXd demostró una prolongación estadísticamente significativa de la supervivencia global en comparación con T-DM1 (HR 0.64; IC 95 % 0.47–0.87; p = 0.0037; SG a 24 meses 77.4 % vs 69.9 %), consolidando la mediana de PFS en 28.8 meses vs 6.8 meses.';
    const resPass = checkTextIntegrity([repaired]);
    expect(resPass.passed).toBe(true);
  });

  // 10. Ensayo 832f4ac2 (DESTINY-Breast03, texto roto)
  it('10. 832f4ac2: text_integrity detecta "del en el"; pasa tras corregir', () => {
    const broken =
      'A 12 meses, la tasa de PFS fue del 75.8 % con T-DXd frente a 34.1 % con T-DM1 (HR 0.28; IC 95 % 0.22–0.37; p < 0.001), una reducción del en el riesgo de progresión o muerte. Tasa de respuesta global del 79.7 % vs 34.2 %.';
    const resFail = checkTextIntegrity([broken]);
    expect(resFail.passed).toBe(false);
    expect(resFail.failures.some((f) => f.includes('del en el'))).toBe(true);

    const repaired =
      'A 12 meses, la tasa de PFS fue del 75.8 % con T-DXd frente a 34.1 % con T-DM1 (HR 0.28; IC 95 % 0.22–0.37; p < 0.001), reduciendo significativamente el riesgo de progresión o muerte. Tasa de respuesta global del 79.7 % vs 34.2 %.';
    const resPass = checkTextIntegrity([repaired]);
    expect(resPass.passed).toBe(true);
  });
});
