import { importFromPath } from './importer/importer';
import { generateContent } from './generator/generator';
import { regenerateEntity, regeneratePending } from './generator/regenerator';
import { purgeJob, purgeAllFixtures, failStaleRunningJobs, PurgeResult } from './purger/purger';
import { verifyDraftAi } from './verify/verifier';
import { reshuffleScenarioQuestions } from './utils/shuffleOptions';
import { exportReviewBatch } from './review/exporter';
import { applyVerdict } from './review/verdictApplier';
import { runGenerateOla2 } from './generator/ola2Generator';
import { createPipelineSupabaseClient } from './db/supabaseClient';

function printHelp(): void {
  console.log(`
Uso del CLI de OncoTrainer Pipeline:

  pipeline import <archivo|carpeta> [--dry-run] [--fixture] [--scenario <slug>]
    Importa JSON de preguntas, flashcards u otras entidades a draft_ai.

  pipeline gen <tipo> --scenario <slug> [--count N] [--batch [N]] [--tier T] [--dry-run] [--fixture]
    Genera contenido estructurado usando LLM compatible con OpenAI y contexto clínico.
    Con --batch (por defecto 5) solicita el lote en una sola llamada LLM y valida cada pieza por separado.

  pipeline verify [--job <id>] [--limit N]
    Verifica piezas en draft_ai contra Crossref, PubMed, Tiers, estructura y duplicados.
    Si fallan controles block, regenera hasta 2 veces; si pasa, mueve a auto_verified.

  pipeline regen <entity_type> <id> [--note "<texto>"]
    Regenera una pieza fallida creando un nuevo intento con críticas y notas editoriales.

  pipeline regen --pending
    Procesa y regenera automáticamente todas las piezas marcadas como changes_requested / pendientes.

  pipeline purge --job <id> [--dry-run]
    Elimina registros de prueba asociados a un job FIXTURE y toda su cadena transitiva.

  pipeline purge --all-fixtures [--dry-run]
    Elimina todos los datos FIXTURE de la base y residuos huérfanos de pruebas previas.

  pipeline reshuffle --scenario <slug>
    Mezcla deterministamente las opciones de todas las preguntas de un escenario para balancear la posición de la respuesta correcta (máx. 40 % por letra).

  pipeline export-review --scenario <slug> [--status auto_verified]
    Exporta el lote de piezas para inspección clínica del Coordinador IA a docs/review/<slug>/<YYYY-MM-DD>-lote-<n>.md (máx. 20 piezas por archivo).

  pipeline apply-verdict <archivo-veredicto.json> [--dry-run]
    Aplica decisiones de revisión del Coordinador IA (approve, edit_and_approve, regen, reject) autenticado con su rol.

  pipeline gen-ola2 [--scenario <slug>] [--dry-run]
    Genera casos clínicos de la Ola 2 para los 6 escenarios (o uno específico),
    los verifica automáticamente, balancea las opciones y exporta el lote de revisión.

Ejemplos:
  pipeline import fixtures/caso_clinico.valid.json --dry-run
  pipeline gen pregunta_control --scenario her2-temprano --batch 5 --tier 1 --fixture
  pipeline verify --job 8b6969c8-06ab-43e7-af5a-4a452413ff0d
  pipeline regen questions fdb80eaa-ac36-4a1d-9f6c-3710019d2f86 --note "Ajustar dosis"
  pipeline regen --pending
  pipeline purge --all-fixtures --dry-run
  pipeline purge --all-fixtures
  pipeline purge --job 8b6969c8-06ab-43e7-af5a-4a452413ff0d
  pipeline reshuffle --scenario her2-temprano
`);
}

function printPurgeResult(res: PurgeResult): void {
  if (res.dryRun) {
    console.log('\n--- SIMULACIÓN DE PURGA (--dry-run) ---');
    console.log(`Trabajos en 'running' (>1h) detectados:  ${res.staleJobsTimedOut}`);
    console.log(`Trabajos FIXTURE a eliminar:            ${res.purgedJobsCount} (${res.jobIds.join(', ') || 'ninguno'})`);
    console.log(`Preguntas a eliminar:                   ${res.purgedQuestions}`);
    if (res.details?.questions.length) {
      res.details.questions.forEach((q) => console.log(`  - [${q.id.slice(0, 8)}] ${(q.stem || '').slice(0, 80)}...`));
    }
    console.log(`Opciones de preguntas a eliminar:       ${res.purgedOptions}`);
    console.log(`Capítulos de ruta a eliminar:           ${res.purgedChapters}`);
    if (res.details?.chapters.length) {
      res.details.chapters.forEach((c) => console.log(`  - [${c.id.slice(0, 8)}] ${c.title || ''}`));
    }
    console.log(`Flashcards a eliminar:                  ${res.purgedFlashcards}`);
    console.log(`Ensayos a eliminar:                     ${res.purgedTrials}`);
    console.log(`Brazos de ensayo a eliminar:            ${res.purgedTrialArms}`);
    console.log(`Checks de verificación a borrar:        ${res.purgedChecks}`);
    console.log(`Eventos de revisión a borrar:           ${res.purgedEvents}`);
    console.log('\n[DRY-RUN] No se realizó ninguna modificación en la base de datos.');
  } else {
    console.log('\n--- RESULTADO DE LA PURGA ---');
    console.log(`Trabajos en 'running' (>1h) a 'failed': ${res.staleJobsTimedOut}`);
    console.log(`Trabajos FIXTURE eliminados:            ${res.purgedJobsCount}`);
    console.log(`Preguntas eliminadas:                   ${res.purgedQuestions}`);
    console.log(`Opciones eliminadas:                    ${res.purgedOptions}`);
    console.log(`Capítulos eliminados:                   ${res.purgedChapters}`);
    console.log(`Flashcards eliminadas:                  ${res.purgedFlashcards}`);
    console.log(`Ensayos eliminados:                     ${res.purgedTrials}`);
    console.log(`Brazos eliminados:                      ${res.purgedTrialArms}`);
    console.log(`Checks de verificación borrados:        ${res.purgedChecks}`);
    console.log(`Eventos de revisión borrados:           ${res.purgedEvents}`);
    console.log(`Job(s) eliminado(s):                    ${res.purgedJob ? 'SÍ' : 'NO'}`);
    console.log('\nBase de datos limpia.');
  }
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const command = args[0];

  if (!command || command === '--help' || command === '-h' || command === 'help') {
    printHelp();
    process.exit(0);
  }

  try {
    if (command === 'import') {
      const targetPath = args[1];
      if (!targetPath) {
        console.error('Error: Debes especificar un archivo o carpeta para importar.');
        process.exit(1);
      }

      const dryRun = args.includes('--dry-run');
      const isFixture = args.includes('--fixture');
      let scenarioSlug: string | undefined;

      const scIdx = args.indexOf('--scenario');
      if (scIdx !== -1 && args[scIdx + 1]) {
        scenarioSlug = args[scIdx + 1];
      }

      console.log(`=== PIPELINE IMPORT: ${targetPath} (dry-run: ${dryRun}) ===`);
      const report = await importFromPath(targetPath, { dryRun, isFixture, scenarioSlug });

      console.log(`\nArchivos analizados: ${report.totalFiles}`);
      console.log(`Total elementos:    ${report.totalItems}`);
      console.log(`Elementos válidos:  ${report.validCount}`);
      if (report.breakdown && Object.keys(report.breakdown).length > 0) {
        for (const [entityType, count] of Object.entries(report.breakdown)) {
          console.log(`  · ${entityType}: ${count}`);
        }
      }
      console.log(`Elementos inválidos:${report.invalidCount}`);
      console.log(`Duplicados omitidos:${report.skippedCount}`);
      console.log(`Insertados en BD:   ${report.createdCount}`);
      if (report.jobId) {
        console.log(`Job ID creado:      ${report.jobId}`);
      }

      if (report.errors.length > 0) {
        console.log('\n--- Detalle de Errores de Validación ---');
        for (const err of report.errors) {
          console.log(`[${err.file}] Elemento #${err.index + 1} (${err.type || 'desconocido'}):`);
          err.errors.forEach((e) => console.log(`  - ${e}`));
        }
      }

      if (report.warnings && report.warnings.length > 0) {
        console.log('\n--- Advertencias del Importador ---');
        report.warnings.forEach((w) => console.log(`  [WARN] ${w}`));
      }

      if (report.invalidCount > 0 && report.createdCount === 0 && !dryRun) {
        process.exit(1);
      }
    } else if (command === 'gen') {
      const type = args[1];
      if (!type) {
        console.error('Error: Debes especificar el tipo de entidad a generar (ej. pregunta_control).');
        process.exit(1);
      }

      let scenarioSlug = '';
      const scIdx = args.indexOf('--scenario');
      if (scIdx !== -1 && args[scIdx + 1]) {
        scenarioSlug = args[scIdx + 1];
      } else {
        console.error('Error: --scenario <slug> es obligatorio.');
        process.exit(1);
      }

      let count = 1;
      const countIdx = args.indexOf('--count');
      if (countIdx !== -1 && args[countIdx + 1]) {
        count = parseInt(args[countIdx + 1], 10);
      }

      let batch = false;
      let batchSize = 5;
      const batchIdx = args.indexOf('--batch');
      if (batchIdx !== -1) {
        batch = true;
        const nextVal = args[batchIdx + 1];
        if (nextVal && !nextVal.startsWith('--') && !isNaN(parseInt(nextVal, 10))) {
          batchSize = parseInt(nextVal, 10);
        }
        if (countIdx === -1) {
          count = batchSize;
        }
      }

      let tier = 1;
      const tierIdx = args.indexOf('--tier');
      if (tierIdx !== -1 && args[tierIdx + 1]) {
        tier = parseInt(args[tierIdx + 1], 10);
      }

      const dryRun = args.includes('--dry-run');
      const isFixture = args.includes('--fixture');

      console.log(
        `=== PIPELINE GEN: ${type} (escenario: ${scenarioSlug}, count: ${count}, batch: ${batch ? batchSize : 'no'}, tier: ${tier}, dry-run: ${dryRun}) ===`
      );

      const report = await generateContent({
        type,
        scenarioSlug,
        count,
        batch,
        batchSize,
        tier,
        dryRun,
        isFixture
      });

      console.log(`\nModelo utilizado:   ${report.model}`);
      console.log(`Tokens totales:     ${report.totalTokens}`);
      console.log(`Elementos creados:  ${report.createdCount}`);
      console.log(`Rechazados auto:    ${report.rejectedCount}`);
      if (report.jobId) {
        console.log(`Job ID registrado:  ${report.jobId}`);
      }

      for (const item of report.items) {
        console.log(
          `\nElemento #${item.index}: ${item.valid ? 'VÁLIDO' : 'RECHAZADO'} (intentos: ${item.attempts})`
        );
        if (!item.valid) {
          item.errors.forEach((e) => console.log(`  - ${e}`));
        } else {
          console.log(`  Título/Stem: ${item.data.title || item.data.stem}`);
        }
      }

      if (report.createdCount === 0 && !dryRun) {
        process.exit(1);
      }
    } else if (command === 'verify') {
      let jobId: string | undefined;
      const jobIdx = args.indexOf('--job');
      if (jobIdx !== -1 && args[jobIdx + 1]) {
        jobId = args[jobIdx + 1];
      }

      let limit: number | undefined;
      const limIdx = args.indexOf('--limit');
      if (limIdx !== -1 && args[limIdx + 1]) {
        limit = parseInt(args[limIdx + 1], 10);
      }

      let scenarioSlug: string | undefined;
      const scIdx = args.indexOf('--scenario');
      if (scIdx !== -1 && args[scIdx + 1]) {
        scenarioSlug = args[scIdx + 1];
      }

      let entityId: string | undefined;
      const idIdx = args.indexOf('--id');
      if (idIdx !== -1 && args[idIdx + 1]) {
        entityId = args[idIdx + 1];
      }

      const all = args.includes('--all');

      let maxRegenAttempts: number | undefined;
      const mrIdx = args.indexOf('--max-regen');
      if (mrIdx !== -1 && args[mrIdx + 1]) {
        maxRegenAttempts = parseInt(args[mrIdx + 1], 10);
      }

      console.log(`=== PIPELINE VERIFY: Verificando piezas (id: ${entityId || 'todas'}, escenario: ${scenarioSlug || 'todos'}, job: ${jobId || 'todos'}, limit: ${limit || 'sin límite'}, all: ${all}) ===`);
      const report = await verifyDraftAi({ jobId, limit, scenarioSlug, entityId, all, maxRegenAttempts });

      console.log(`\nTotal procesadas:   ${report.totalProcessed}`);
      console.log(`Pasan auto_verified: ${report.autoVerified}`);
      console.log(`Requieren cambios:  ${report.changesRequested}`);
      console.log(`Regeneradas:        ${report.regenerated}`);

      if (report.trialResults && report.trialResults.length > 0) {
        console.log('\n--- Ensayos Clínicos Verificados ---');
        for (const tr of report.trialResults) {
          console.log(`* Ensayo ${tr.acronym} (${tr.trialId}) -> ${tr.finalStatus.toUpperCase()}`);
          if (tr.blockFailures.length > 0) {
            console.log('  Fallos bloqueantes:');
            tr.blockFailures.forEach((f) => console.log(`   [BLOCK] ${f}`));
          }
          if (tr.warnings.length > 0) {
            console.log('  Advertencias:');
            tr.warnings.forEach((w) => console.log(`   [WARN]  ${w}`));
          }
        }
      }

      for (const r of report.results) {
        console.log(`\n* Pregunta ${r.questionId} -> ${r.finalStatus.toUpperCase()} (regeneraciones: ${r.regenerationsCount})`);
        if (r.blockFailures.length > 0) {
          console.log('  Fallos bloqueantes:');
          r.blockFailures.forEach((f) => console.log(`   [BLOCK] ${f}`));
        }
        if (r.warnings.length > 0) {
          console.log('  Advertencias:');
          r.warnings.forEach((w) => console.log(`   [WARN]  ${w}`));
        }
      }

      if (report.trialResults && report.trialResults.length > 0) {
        console.log(`\n--- Ensayos Clínicos Verificados (${report.trialResults.length}) ---`);
        for (const tr of report.trialResults) {
          console.log(`\n* Ensayo ${tr.acronym} (${tr.doi}) -> ${tr.finalStatus.toUpperCase()}`);
          if (tr.blockFailures.length > 0) {
            console.log('  Fallos bloqueantes:');
            tr.blockFailures.forEach((f) => console.log(`   [BLOCK] ${f}`));
          }
          if (tr.warnings.length > 0) {
            console.log('  Advertencias:');
            tr.warnings.forEach((w) => console.log(`   [WARN]  ${w}`));
          }
        }
      }
    } else if (command === 'regen') {
      const isPending = args.includes('--pending');
      const dryRun = args.includes('--dry-run');

      if (isPending) {
        console.log(`=== PIPELINE REGEN: Procesando pedidos de regeneración humanos pendientes ${dryRun ? '(--dry-run)' : ''} ===`);
        const reports = await regeneratePending({ dryRun });
        if (dryRun) {
          return;
        }
        console.log(`\nTotal procesadas: ${reports.length}`);
        const successful = reports.filter((r) => r.success).length;
        console.log(`Regeneradas con éxito: ${successful}`);
        console.log(`Fallidas:             ${reports.length - successful}`);
        for (const rep of reports) {
          console.log(`* Anterior ${rep.previousId} -> Nuevo ${rep.newId || rep.previousId} (${rep.success ? 'ÉXITO' : 'FALLO'})`);
          if (!rep.success) {
            rep.errors.forEach((e) => console.log(`    - ${e}`));
          }
        }
      } else {
        const entityType = args[1] || 'questions';
        const entityId = args[2];

        if (!entityId || entityId.startsWith('--')) {
          console.error('Error: Debes especificar el ID de la entidad a regenerar (ej. pipeline regen questions <id>) o usar --pending.');
          process.exit(1);
        }

        let note: string | undefined;
        const noteIdx = args.indexOf('--note');
        if (noteIdx !== -1 && args[noteIdx + 1]) {
          note = args[noteIdx + 1];
        }

        console.log(`=== PIPELINE REGEN: Regenerando ${entityType} ${entityId} ===`);
        const report = await regenerateEntity({
          entityType,
          id: entityId,
          note
        });

        console.log(`\nResultado:        ${report.success ? 'ÉXITO' : 'FALLO'}`);
        console.log(`ID anterior:      ${report.previousId}`);
        if (report.newId) console.log(`ID nuevo:         ${report.newId}`);
        if (report.jobId) console.log(`Job ID:           ${report.jobId}`);
        console.log(`Modelo:           ${report.model}`);
        console.log(`Tokens:           ${report.totalTokens}`);

        if (!report.success) {
          console.log('Errores:');
          report.errors.forEach((e) => console.log(`  - ${e}`));
          process.exit(1);
        }
      }
    } else if (command === 'purge') {
      const allFixtures = args.includes('--all-fixtures');
      const dryRun = args.includes('--dry-run');

      let jobId = '';
      const jobIdx = args.indexOf('--job');
      if (jobIdx !== -1 && args[jobIdx + 1]) {
        jobId = args[jobIdx + 1];
      } else if (!allFixtures && args[1] && !args[1].startsWith('--')) {
        jobId = args[1];
      }

      if (!allFixtures && !jobId) {
        console.error('Error: Debes especificar --job <uuid> o --all-fixtures [--dry-run]');
        process.exit(1);
      }

      if (allFixtures) {
        console.log(`=== PIPELINE PURGE: Purgando TODOS los datos FIXTURE ${dryRun ? '(--dry-run SIMULACIÓN)' : ''} ===`);
        const res = await purgeAllFixtures({ dryRun });
        printPurgeResult(res);
      } else {
        console.log(`=== PIPELINE PURGE: Purgando job FIXTURE ${jobId} ${dryRun ? '(--dry-run SIMULACIÓN)' : ''} ===`);
        const res = await purgeJob(jobId, { dryRun });
        printPurgeResult(res);
      }
    } else if (command === 'reshuffle') {
      const scIdx = args.indexOf('--scenario');
      const scenarioSlug = scIdx !== -1 && args[scIdx + 1] ? args[scIdx + 1] : args[1];
      if (!scenarioSlug || scenarioSlug.startsWith('--')) {
        console.error('Error: Debes especificar el escenario con --scenario <slug>');
        process.exit(1);
      }
      console.log(`=== PIPELINE RESHUFFLE: Mezclando opciones para escenario '${scenarioSlug}' ===`);
      const supabase = createPipelineSupabaseClient();
      const report = await reshuffleScenarioQuestions(supabase, scenarioSlug);
      console.log(`Total preguntas:       ${report.totalQuestions}`);
      console.log(`Preguntas mezcladas:   ${report.shuffledQuestions}`);
      console.log(`Preguntas omitidas:    ${report.skippedQuestions}`);
      console.log('Distribución antes:   ', report.distributionBefore);
      console.log('Distribución después:  ', report.distributionAfter);
      console.log(`Balance de respuestas: ${report.balanceCheck.passed ? 'PASA (<= 40 %)' : 'FALLA (> 40 %)'}`);
      if (!report.balanceCheck.passed) {
        console.error(`Error: ${report.balanceCheck.reason}`);
        process.exit(1);
      }
    } else if (command === 'export-review') {
      const scIdx = args.indexOf('--scenario');
      const scenarioSlug = scIdx !== -1 && args[scIdx + 1] ? args[scIdx + 1] : args[1];
      if (!scenarioSlug || scenarioSlug.startsWith('--')) {
        console.error('Error: Debes especificar el escenario con --scenario <slug>');
        process.exit(1);
      }

      let statusFilter: string | undefined;
      const stIdx = args.indexOf('--status');
      if (stIdx !== -1 && args[stIdx + 1]) {
        statusFilter = args[stIdx + 1];
      }

      let outputFileName: string | undefined;
      const outIdx = args.indexOf('--output-file');
      if (outIdx !== -1 && args[outIdx + 1]) {
        outputFileName = args[outIdx + 1];
      }

      let maxPerBatch: number | undefined;
      const maxIdx = args.indexOf('--max-per-batch');
      if (maxIdx !== -1 && args[maxIdx + 1]) {
        maxPerBatch = parseInt(args[maxIdx + 1], 10);
      }

      console.log(`=== PIPELINE EXPORT-REVIEW: Exportando lote para escenario '${scenarioSlug}' (status: ${statusFilter || 'todos no publicados'}) ===`);
      const result = await exportReviewBatch({
        scenarioSlug,
        status: statusFilter,
        outputFileName,
        maxPerBatch
      });

      console.log(`\nTotal piezas exportadas: ${result.totalPieces}`);
      console.log(`Archivos generados:       ${result.files.length}`);
      result.files.forEach((f) => console.log(`  - ${f}`));
    } else if (command === 'apply-verdict') {
      const targetFile = args[1];
      if (!targetFile || targetFile.startsWith('--')) {
        console.error('Error: Debes especificar la ruta del archivo de veredicto (ej. docs/review/her2-temprano/2026-10-30-calibracion-veredicto.json)');
        process.exit(1);
      }
      const dryRun = args.includes('--dry-run');

      console.log(`=== PIPELINE APPLY-VERDICT: Aplicando decisiones de veredicto (${targetFile}) ${dryRun ? '(--dry-run)' : ''} ===`);
      const result = await applyVerdict(targetFile, { dryRun });

      console.log(`\nTotal piezas evaluadas:       ${result.totalItems}`);
      console.log(`  - Aprobadas (approve):        ${result.approvedCount}`);
      console.log(`  - Editadas y aprobadas:       ${result.editedAndApprovedCount}`);
      console.log(`  - Piden cambios (regen):      ${result.regenCount}`);
      console.log(`  - Rechazadas (reject):        ${result.rejectedCount}`);
      console.log(`  - Reclasificadas (reclassify): ${result.reclassifiedCount}`);
      console.log(`  - Restauradas (restore):      ${result.restoredCount}`);
      console.log(`\nArchivo de resultados:        ${result.resultMarkdownPath}`);

      const failures = result.details.filter((d) => !d.success);
      if (failures.length > 0) {
        console.error(`\nALERTA: ${failures.length} piezas presentaron errores:`);
        failures.forEach((f) => console.error(`  - [${f.shortId}] (${f.entityType}) ${f.action}: ${f.error}`));
        process.exit(1);
      }
    } else if (command === 'gen-ola2' || command === 'generate-ola2') {
      const scIdx = args.indexOf('--scenario');
      const scenario = scIdx !== -1 && args[scIdx + 1] ? args[scIdx + 1] : undefined;
      const dryRun = args.includes('--dry-run');

      console.log(`=== PIPELINE GEN-OLA2: Generando casos de Ola 2 ${scenario ? `para '${scenario}'` : 'para todos los escenarios'} ${dryRun ? '(--dry-run)' : ''} ===`);
      await runGenerateOla2({ scenario, dryRun });
    } else {
      console.error(`Comando desconocido: '${command}'`);
      printHelp();
      process.exit(1);
    }

    // Al finalizar cualquier comando con éxito, marcar jobs atascados en running
    await failStaleRunningJobs();
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`\nError en pipeline: ${msg}`);
    process.exit(1);
  }
}

main();
