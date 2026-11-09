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
  const summary: any[] = [];

  for (const f of files) {
    console.log(`\n======================================================`);
    console.log(`=== APLICANDO EN REAL: ${f} ===`);
    console.log(`======================================================`);
    try {
      const res = await applyVerdict(f, { dryRun: false });
      console.log(`Total: ${res.totalItems} | Aprobadas: ${res.approvedCount} | Edit & App: ${res.editedAndApprovedCount} | Reclassified: ${res.reclassifiedCount}`);
      totalItems += res.totalItems;
      const failures = res.details.filter(d => !d.success);
      if (failures.length > 0) {
        allSuccess = false;
        console.error(`Fallos en ${f}:`, failures);
      }
      summary.push({
        file: f,
        total: res.totalItems,
        editAndApprove: res.editedAndApprovedCount,
        reclassified: res.reclassifiedCount,
        report: res.resultMarkdownPath
      });
    } catch (err) {
      allSuccess = false;
      console.error(`Error crítico en ${f}:`, err);
      break;
    }
  }

  console.log(`\n======================================================`);
  console.log(`TOTAL GENERAL PROCESADO EN REAL: ${totalItems} piezas.`);
  console.log(`RESULTADO FINAL: ${allSuccess ? '100% EXITOSO' : 'CON ERRORES'}`);
  console.log(`RESUMEN:`, JSON.stringify(summary, null, 2));
  console.log(`======================================================`);

  if (!allSuccess) process.exit(1);
}

run();
