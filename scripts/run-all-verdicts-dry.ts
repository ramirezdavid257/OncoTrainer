import { applyVerdict } from '../pipeline/src/review/verdictApplier';

async function run() {
  const files = [
    'docs/review/rh-her2neg-temprano/2026-11-08-veredicto-entornos.json',
    'docs/review/tn-temprano/2026-11-08-veredicto-entornos.json',
    'docs/review/her2-temprano/2026-11-08-veredicto-entornos.json',
    'docs/review/her2-metastasico/2026-11-08-veredicto-entornos.json',
    'docs/review/rh-her2neg-metastasico/2026-11-08-veredicto-entornos.json',
    'docs/review/tn-metastasico/2026-11-08-veredicto-entornos.json',
    'docs/review/entornos/2026-11-08-veredicto-nodos-fc-rc.json'
  ];

  let totalItems = 0;
  let allSuccess = true;

  for (const f of files) {
    console.log(`\n======================================================`);
    console.log(`=== DRY RUN: ${f} ===`);
    console.log(`======================================================`);
    try {
      const res = await applyVerdict(f, { dryRun: true });
      console.log(`Total: ${res.totalItems} | Aprobadas: ${res.approvedCount} | Edit & App: ${res.editedAndApprovedCount} | Reclassified: ${res.reclassifiedCount}`);
      totalItems += res.totalItems;
      const failures = res.details.filter(d => !d.success);
      if (failures.length > 0) {
        allSuccess = false;
        console.error(`Fallos en ${f}:`, failures);
      }
    } catch (err) {
      allSuccess = false;
      console.error(`Error crítico en ${f}:`, err);
    }
  }

  console.log(`\nTOTAL GENERAL EVALUADO EN DRY-RUN: ${totalItems} piezas.`);
  console.log(`RESULTADO DRY RUN: ${allSuccess ? '100% EXITOSO' : 'CON ERRORES'}`);
  if (!allSuccess) process.exit(1);
}

run();
