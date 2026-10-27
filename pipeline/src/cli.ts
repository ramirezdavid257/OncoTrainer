import { importFromPath } from './importer/importer';
import { generateContent } from './generator/generator';
import { purgeJob } from './purger/purger';

function printHelp(): void {
  console.log(`
Uso del CLI de OncoTrainer Pipeline:

  pipeline import <archivo|carpeta> [--dry-run] [--fixture] [--scenario <slug>]
    Importa JSON de preguntas, flashcards u otras entidades a draft_ai.

  pipeline gen <tipo> --scenario <slug> [--count N] [--tier T] [--dry-run] [--fixture]
    Genera contenido estructurado usando LLM compatible con OpenAI y contexto clínico.

  pipeline purge --job <id>
    Elimina registros de prueba en draft_ai asociados a un job marcado como FIXTURE.

Ejemplos:
  pipeline import fixtures/caso_clinico.valid.json --dry-run
  pipeline gen pregunta_control --scenario her2-temprano --count 3 --tier 1 --fixture
  pipeline purge --job 123e4567-e89b-12d3-a456-426614174000
`);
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

      let tier = 1;
      const tierIdx = args.indexOf('--tier');
      if (tierIdx !== -1 && args[tierIdx + 1]) {
        tier = parseInt(args[tierIdx + 1], 10);
      }

      const dryRun = args.includes('--dry-run');
      const isFixture = args.includes('--fixture');

      console.log(
        `=== PIPELINE GEN: ${type} (escenario: ${scenarioSlug}, count: ${count}, tier: ${tier}, dry-run: ${dryRun}) ===`
      );

      const report = await generateContent({
        type,
        scenarioSlug,
        count,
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
    } else if (command === 'purge') {
      let jobId = '';
      const jobIdx = args.indexOf('--job');
      if (jobIdx !== -1 && args[jobIdx + 1]) {
        jobId = args[jobIdx + 1];
      } else if (args[1] && !args[1].startsWith('--')) {
        jobId = args[1];
      } else {
        console.error('Error: Debes especificar el ID del job con --job <uuid>');
        process.exit(1);
      }

      console.log(`=== PIPELINE PURGE: Eliminando job FIXTURE ${jobId} ===`);
      const res = await purgeJob(jobId);
      console.log(`Preguntas eliminadas:  ${res.purgedQuestions}`);
      console.log(`Capítulos eliminados:  ${res.purgedChapters}`);
      console.log(`Flashcards eliminadas: ${res.purgedFlashcards}`);
      console.log(`Job eliminado:         ${res.purgedJob ? 'SÍ' : 'NO'}`);
      console.log('Base de datos limpia.');
    } else {
      console.error(`Comando desconocido: '${command}'`);
      printHelp();
      process.exit(1);
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error(`\nError en pipeline: ${msg}`);
    process.exit(1);
  }
}

main();
