import fs from 'node:fs';
import path from 'node:path';
import { importFromPath } from '../../pipeline/src/importer/importer';
import { verifyDraftAi } from '../../pipeline/src/verify/verifier';
import { exportReviewBatch } from '../../pipeline/src/review/exporter';
import { createPipelineSupabaseClient } from '../../pipeline/src/db/supabaseClient';

import {
  trialsHer2Temprano,
  trialsRhTemprano,
  trialsTnTemprano,
  trialsRhMetastasico,
  trialsHer2Metastasico,
  trialsTnMetastasico
} from './trialsCatalog';

import { casesHer2Temprano } from './casesHer2Temprano';
import { casesRhTemprano } from './casesRhTemprano';
import { casesTnTemprano } from './casesTnTemprano';
import { casesRhMetastasico } from './casesRhMetastasico';
import { casesHer2Metastasico } from './casesHer2Metastasico';
import { casesTnMetastasico } from './casesTnMetastasico';

interface ScenarioSetup {
  folderSlug: string;
  dbSlug: string;
  name: string;
  trials: unknown[];
  cases: unknown[];
}

const scenarios: ScenarioSetup[] = [
  {
    folderSlug: 'her2-temprano',
    dbSlug: 'her2-temprano',
    name: 'HER2+ Temprano',
    trials: trialsHer2Temprano,
    cases: casesHer2Temprano
  },
  {
    folderSlug: 'rh-her2neg-temprano',
    dbSlug: 'rh-adyuvante',
    name: 'RH+/HER2− Temprano',
    trials: trialsRhTemprano,
    cases: casesRhTemprano
  },
  {
    folderSlug: 'tn-temprano',
    dbSlug: 'tn-temprano',
    name: 'Triple Negativo Temprano',
    trials: trialsTnTemprano,
    cases: casesTnTemprano
  },
  {
    folderSlug: 'rh-her2neg-metastasico',
    dbSlug: 'rh-metastasico',
    name: 'RH+/HER2− Metastásico',
    trials: trialsRhMetastasico,
    cases: casesRhMetastasico
  },
  {
    folderSlug: 'her2-metastasico',
    dbSlug: 'her2-metastasico',
    name: 'HER2+ Metastásico',
    trials: trialsHer2Metastasico,
    cases: casesHer2Metastasico
  },
  {
    folderSlug: 'tn-metastasico',
    dbSlug: 'tn-metastasico',
    name: 'Triple Negativo Metastásico',
    trials: trialsTnMetastasico,
    cases: casesTnMetastasico
  }
];

async function main() {
  console.log('================================================================');
  console.log('PRIMERA OLA: 6 ESCENARIOS DE MAMA (120 CASOS ANCLA + ENSAYOS)');
  console.log('================================================================\n');

  const supabase = createPipelineSupabaseClient();
  const summary: Array<{
    scenario: string;
    trialsCount: number;
    casesCount: number;
    imported: { trials: number; cases: number; skipped: number };
    verified: { autoVerified: number; changesRequested: number };
    exported: { pieces: number; files: string[] };
  }> = [];

  for (const sc of scenarios) {
    console.log(`\n>>> [1/4] Preparando archivos inbox para ${sc.name} (${sc.folderSlug})...`);
    const inboxDir = path.resolve(process.cwd(), 'pipeline/inbox', sc.folderSlug);
    fs.mkdirSync(inboxDir, { recursive: true });

    const trialsFile = path.join(inboxDir, '01-ensayos.json');
    const casesFile = path.join(inboxDir, '02-casos-ancla.json');

    fs.writeFileSync(trialsFile, JSON.stringify(sc.trials, null, 2), 'utf8');
    fs.writeFileSync(casesFile, JSON.stringify(sc.cases, null, 2), 'utf8');
    console.log(`    - Ensayos escritos: ${sc.trials.length} en ${trialsFile}`);
    console.log(`    - Casos ancla escritos: ${sc.cases.length} en ${casesFile}`);

    console.log(`\n>>> [2/4] Importando a Supabase para ${sc.name} (scenario: ${sc.folderSlug})...`);
    const importReport = await importFromPath(inboxDir, {
      scenarioSlug: sc.folderSlug,
      client: supabase
    });

    console.log(`    - Total items: ${importReport.totalItems}`);
    console.log(`    - Válidos: ${importReport.validCount}`);
    console.log(`    - Omitidos (ya idénticos): ${importReport.skippedCount}`);
    console.log(`    - Insertados: ${importReport.createdCount}`);
    if (importReport.invalidCount > 0) {
      console.error(`    - [ERROR] Inválidos: ${importReport.invalidCount}`);
      for (const err of importReport.errors) {
        console.error(`      * ${err.file} item #${err.index}: ${err.errors.join('; ')}`);
      }
      throw new Error(`Importación falló para ${sc.name} por elementos inválidos.`);
    }

    console.log(`\n>>> [3/4] Verificando piezas draft_ai para ${sc.name}...`);
    const verifyReport = await verifyDraftAi({
      scenarioSlug: sc.folderSlug,
      client: supabase
    });

    console.log(`    - Total verificados: ${verifyReport.totalProcessed}`);
    console.log(`    - Auto verified: ${verifyReport.autoVerified}`);
    console.log(`    - Changes requested: ${verifyReport.changesRequested}`);
    if (verifyReport.changesRequested > 0) {
      console.warn(`    - [AVISO] Piezas que requieren cambios: ${verifyReport.changesRequested}`);
      for (const res of verifyReport.results.filter((r) => r.finalStatus === 'changes_requested')) {
        console.warn(`      * Pregunta ${res.questionId}:`);
        res.blockFailures.forEach((bf) => console.warn(`        [BLOCK] ${bf}`));
      }
      if (verifyReport.trialResults) {
        for (const tr of verifyReport.trialResults.filter((t) => t.finalStatus === 'changes_requested')) {
          console.warn(`      * Ensayo ${tr.acronym} (${tr.doi}):`);
          tr.blockFailures.forEach((bf) => console.warn(`        [BLOCK] ${bf}`));
        }
      }
    }

    console.log(`\n>>> [4/4] Exportando lote de revisión para ${sc.name}...`);
    const exportResult = await exportReviewBatch({
      scenarioSlug: sc.folderSlug,
      client: supabase
    });

    console.log(`    - Piezas exportadas: ${exportResult.totalPieces}`);
    console.log(`    - Archivos generados: ${exportResult.files.length}`);
    exportResult.files.forEach((f) => console.log(`      * ${f}`));

    summary.push({
      scenario: sc.name,
      trialsCount: sc.trials.length,
      casesCount: sc.cases.length,
      imported: {
        trials: sc.trials.length,
        cases: sc.cases.length,
        skipped: importReport.skippedCount
      },
      verified: {
        autoVerified: verifyReport.autoVerified,
        changesRequested: verifyReport.changesRequested
      },
      exported: {
        pieces: exportResult.totalPieces,
        files: exportResult.files
      }
    });
  }

  console.log('\n================================================================');
  console.log('RESUMEN DE EJECUCIÓN DE LA PRIMERA OLA');
  console.log('================================================================');
  console.table(
    summary.map((s) => ({
      Escenario: s.scenario,
      Ensayos: s.trialsCount,
      Casos: s.casesCount,
      'Omitidos/Upsert': s.imported.skipped,
      'Auto-Verified': s.verified.autoVerified,
      'Changes Req': s.verified.changesRequested,
      'Exportadas para Revisión': s.exported.pieces
    }))
  );
}

main().catch((err) => {
  console.error('Error fatal durante la ejecución:', err);
  process.exit(1);
});
