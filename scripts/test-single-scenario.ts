import fs from 'node:fs';
import path from 'node:path';
import { importFromPath } from '../pipeline/src/importer/importer';
import { verifyDraftAi } from '../pipeline/src/verify/verifier';
import { exportReviewBatch } from '../pipeline/src/review/exporter';
import { createPipelineSupabaseClient } from '../pipeline/src/db/supabaseClient';
import { trialsHer2Temprano } from './primera-ola/trialsCatalog';
import { casesHer2Temprano } from './primera-ola/casesHer2Temprano';

async function testScenario() {
  const supabase = createPipelineSupabaseClient();
  const folderSlug = 'her2-temprano';
  const inboxDir = path.resolve(process.cwd(), 'pipeline/inbox', folderSlug);
  fs.mkdirSync(inboxDir, { recursive: true });

  fs.writeFileSync(path.join(inboxDir, '01-ensayos.json'), JSON.stringify(trialsHer2Temprano, null, 2), 'utf8');
  fs.writeFileSync(path.join(inboxDir, '02-casos-ancla.json'), JSON.stringify(casesHer2Temprano, null, 2), 'utf8');

  console.log('>>> [1] Importando her2-temprano...');
  const importReport = await importFromPath(inboxDir, {
    scenarioSlug: folderSlug,
    client: supabase
  });
  console.log(`    - Total: ${importReport.totalItems}, Válidos: ${importReport.validCount}, Omitidos: ${importReport.skippedCount}, Creados/Actualizados: ${importReport.createdCount}`);
  if (importReport.invalidCount > 0) {
    console.error('Errores en importación:', importReport.errors);
    process.exit(1);
  }

  console.log('>>> [2] Verificando her2-temprano...');
  const verifyReport = await verifyDraftAi({
    scenarioSlug: folderSlug,
    client: supabase
  });
  console.log(`    - Total: ${verifyReport.totalProcessed}, Auto-verified: ${verifyReport.autoVerified}, Changes requested: ${verifyReport.changesRequested}`);

  console.log('>>> [3] Exportando revisión...');
  const exportResult = await exportReviewBatch({
    scenarioSlug: folderSlug,
    client: supabase
  });
  console.log(`    - Exportadas: ${exportResult.totalPieces} en ${exportResult.files.length} archivos`);
  exportResult.files.forEach(f => console.log(`      * ${f}`));
}

testScenario().catch(err => {
  console.error(err);
  process.exit(1);
});
