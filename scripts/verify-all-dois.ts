import { CrossrefClient } from '../pipeline/src/verify/clients/crossrefClient';
import { PubMedClient } from '../pipeline/src/verify/clients/pubmedClient';
import { calculateStringSimilarity } from '../pipeline/src/verify/utils/similarity';

interface TrialTest {
  scenario: string;
  acronym: string;
  doi: string;
  expectedTitle?: string;
}

const trialsToTest: TrialTest[] = [
  // 1. her2-temprano (nuevos)
  { scenario: 'her2-temprano', acronym: 'NeoSphere', doi: '10.1016/S1470-2045(11)70336-9' },
  { scenario: 'her2-temprano', acronym: 'TRYPHAENA', doi: '10.1093/annonc/mdt182' },
  { scenario: 'her2-temprano', acronym: 'BCIRG-006', doi: '10.1056/NEJMoa0910383' },
  { scenario: 'her2-temprano', acronym: 'ExteNET', doi: '10.1016/S1470-2045(15)00551-3' },
  { scenario: 'her2-temprano', acronym: 'HannaH', doi: '10.1016/S1470-2045(12)70329-7' },

  // 2. rh-her2neg-temprano
  { scenario: 'rh-her2neg-temprano', acronym: 'TAILORx', doi: '10.1056/NEJMoa1804710' },
  { scenario: 'rh-her2neg-temprano', acronym: 'RxPONDER', doi: '10.1056/NEJMoa2108873' },
  { scenario: 'rh-her2neg-temprano', acronym: 'MINDACT', doi: '10.1056/NEJMoa1602253' },
  { scenario: 'rh-her2neg-temprano', acronym: 'monarchE', doi: '10.1200/JCO.20.02514' },
  { scenario: 'rh-her2neg-temprano', acronym: 'NATALEE', doi: '10.1056/NEJMoa2305488' },
  { scenario: 'rh-her2neg-temprano', acronym: 'OlympiA', doi: '10.1056/NEJMoa2105215' },
  { scenario: 'rh-her2neg-temprano', acronym: 'SOFT/TEXT', doi: '10.1056/NEJMoa1404037' },
  { scenario: 'rh-her2neg-temprano', acronym: 'SOFT', doi: '10.1056/NEJMoa1803164' },
  { scenario: 'rh-her2neg-temprano', acronym: 'BIG 1-98', doi: '10.1056/NEJMoa052258' },
  { scenario: 'rh-her2neg-temprano', acronym: 'ATLAS', doi: '10.1016/S0140-6736(12)61963-1' },
  { scenario: 'rh-her2neg-temprano', acronym: 'USOR 9735', doi: '10.1200/JCO.2008.18.4028' },
  { scenario: 'rh-her2neg-temprano', acronym: 'EBCTCG bifosfonatos', doi: '10.1016/S0140-6736(15)60908-4' },

  // 3. tn-temprano
  { scenario: 'tn-temprano', acronym: 'KEYNOTE-522 (pCR)', doi: '10.1056/NEJMoa1910549' },
  { scenario: 'tn-temprano', acronym: 'KEYNOTE-522 (EFS)', doi: '10.1056/NEJMoa2112651' },
  { scenario: 'tn-temprano', acronym: 'KEYNOTE-522 (OS)', doi: '10.1056/NEJMoa2409932' },
  { scenario: 'tn-temprano', acronym: 'CREATE-X', doi: '10.1056/NEJMoa1612645' },
  { scenario: 'tn-temprano', acronym: 'BrighTNess', doi: '10.1016/S1470-2045(18)30111-6' },
  { scenario: 'tn-temprano', acronym: 'CALGB 40603', doi: '10.1200/JCO.2014.57.0572' },
  { scenario: 'tn-temprano', acronym: 'EA1131', doi: '10.1200/JCO.21.00976' },
  { scenario: 'tn-temprano', acronym: 'SYSUCC-001', doi: '10.1001/jama.2020.23370' },
  { scenario: 'tn-temprano', acronym: 'EBCTCG dosis densas', doi: '10.1016/S0140-6736(18)33137-4' },

  // 4. rh-her2neg-metastasico
  { scenario: 'rh-her2neg-metastasico', acronym: 'MONALEESA-2', doi: '10.1056/NEJMoa1609709' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'MONALEESA-2 (OS)', doi: '10.1056/NEJMoa2114663' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'MONALEESA-7 (OS)', doi: '10.1056/NEJMoa1903765' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'MONALEESA-3 (OS)', doi: '10.1056/NEJMoa1911149' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'MONARCH 3', doi: '10.1200/JCO.2017.75.6155' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'MONARCH 2', doi: '10.1200/JCO.2017.73.7585' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'PALOMA-2', doi: '10.1056/NEJMoa1607303' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'PALOMA-3', doi: '10.1056/NEJMoa1505270' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'INAVO120', doi: '10.1056/NEJMoa2404625' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'RIGHT Choice', doi: '10.1200/JCO.24.00144' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'CAPItello-291', doi: '10.1056/NEJMoa2214131' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'SOLAR-1', doi: '10.1056/NEJMoa1813904' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'EMERALD', doi: '10.1200/JCO.22.00338' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'EMBER-3', doi: '10.1056/NEJMoa2410858' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'OlympiAD', doi: '10.1056/NEJMoa1706450' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'EMBRACA', doi: '10.1056/NEJMoa1802905' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'DESTINY-Breast04', doi: '10.1056/NEJMoa2203690' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'DESTINY-Breast06', doi: '10.1056/NEJMoa2407086' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'TROPiCS-02', doi: '10.1200/JCO.22.01002' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'TROPION-Breast01', doi: '10.1200/JCO.24.00920' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'FALCON', doi: '10.1016/S0140-6736(16)32389-3' },
  { scenario: 'rh-her2neg-metastasico', acronym: 'BOLERO-2', doi: '10.1056/NEJMoa1109653' },

  // 5. her2-metastasico
  { scenario: 'her2-metastasico', acronym: 'Slamon 2001', doi: '10.1056/NEJM200103153441101' },
  { scenario: 'her2-metastasico', acronym: 'CLEOPATRA', doi: '10.1056/NEJMoa1113216' },
  { scenario: 'her2-metastasico', acronym: 'CLEOPATRA (OS)', doi: '10.1056/NEJMoa1413513' },
  { scenario: 'her2-metastasico', acronym: 'DESTINY-Breast03', doi: '10.1056/NEJMoa2115022' },
  { scenario: 'her2-metastasico', acronym: 'DESTINY-Breast03 (OS)', doi: '10.1016/S0140-6736(22)02420-5' },
  { scenario: 'her2-metastasico', acronym: 'HER2CLIMB', doi: '10.1056/NEJMoa1914609' },
  { scenario: 'her2-metastasico', acronym: 'EMILIA', doi: '10.1056/NEJMoa1209124' },
  { scenario: 'her2-metastasico', acronym: 'DESTINY-Breast12', doi: '10.1038/s41591-024-03261-7' },
  { scenario: 'her2-metastasico', acronym: 'GBG 26', doi: '10.1200/JCO.2008.19.6618' },
  { scenario: 'her2-metastasico', acronym: 'HERNATA', doi: '10.1200/JCO.2010.30.8213' },
  { scenario: 'her2-metastasico', acronym: 'Lapatinib + capecitabina', doi: '10.1056/NEJMoa064320' },
  { scenario: 'her2-metastasico', acronym: 'NALA', doi: '10.1200/JCO.20.00147' },

  // 6. tn-metastasico
  { scenario: 'tn-metastasico', acronym: 'KEYNOTE-355', doi: '10.1016/S0140-6736(20)32531-9' },
  { scenario: 'tn-metastasico', acronym: 'KEYNOTE-355 (OS)', doi: '10.1056/NEJMoa2202809' },
  { scenario: 'tn-metastasico', acronym: 'IMpassion130', doi: '10.1056/NEJMoa1809615' },
  { scenario: 'tn-metastasico', acronym: 'ASCENT', doi: '10.1056/NEJMoa2028485' },
  { scenario: 'tn-metastasico', acronym: 'TNT', doi: '10.1038/s41591-018-0009-7' }
];

async function main() {
  const cr = new CrossrefClient();
  const pm = new PubMedClient();

  console.log(`Verificando ${trialsToTest.length} ensayos clínicos con Crossref y PubMed...\n`);
  const results: any[] = [];

  for (const t of trialsToTest) {
    const crRes = await cr.getWork(t.doi);
    const pmRes = await pm.getArticleByDoi(t.doi);

    const crOk = crRes.exists;
    const pmOk = pmRes.found && Boolean(pmRes.abstract);
    const title = crRes.title || pmRes.title || '';
    const pmid = pmRes.pmid || '';

    if (!crOk || !pmOk) {
      console.error(`FAIL: [${t.scenario}] ${t.acronym} (${t.doi}): Crossref=${crOk}, PubMed=${pmOk}`);
    } else {
      console.log(`OK: [${t.scenario}] ${t.acronym} -> Title: "${title.slice(0, 45)}...", PMID: ${pmid}, Abstract: ${pmRes.abstract?.length} chars`);
    }

    results.push({
      scenario: t.scenario,
      acronym: t.acronym,
      doi: t.doi,
      title,
      pmid,
      year: crRes.year,
      crOk,
      pmOk,
      abstract: pmRes.abstract
    });
  }

  const fails = results.filter(r => !r.crOk || !r.pmOk);
  console.log(`\nResumen: ${results.length - fails.length}/${results.length} ensayos verificados con éxito.`);
  if (fails.length > 0) {
    console.error(`Ensayos con problemas (${fails.length}):`, fails.map(f => `${f.acronym}: ${f.doi}`));
  }
}

main().catch(console.error);
