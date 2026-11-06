import path from 'path';
import { applyVerdict } from '../pipeline/src/review/verdictApplier';

const files = [
  'docs/review/rh-her2neg-temprano/2026-11-05-veredicto-regeneradas.json',
  'docs/review/tn-temprano/2026-11-05-veredicto-regeneradas.json',
  'docs/review/her2-metastasico/2026-11-05-veredicto-regeneradas.json',
  'docs/review/rh-her2neg-metastasico/2026-11-05-veredicto-regeneradas.json',
  'docs/review/tn-metastasico/2026-11-05-veredicto-regeneradas.json'
];

async function main() {
  console.log('=== VERIFICACIÓN EN SECO (--dry-run) DE LOS 5 VEREDICTOS ===\n');
  let grandTotal = 0;
  let totalApproved = 0;
  let totalRegen = 0;
  let totalRejected = 0;

  for (const f of files) {
    const fullPath = path.resolve(process.cwd(), f);
    const res = await applyVerdict(fullPath, { dryRun: true });
    const appCount = res.details.filter(d => d.action === 'approve').length;
    const regCount = res.details.filter(d => d.action === 'regen').length;
    const rejCount = res.details.filter(d => d.action === 'reject').length;

    console.log(`Evaluando: ${f}`);
    console.log(`  Total: ${res.totalItems} | Aprobadas: ${appCount} | Regen: ${regCount} | Rechazadas: ${rejCount}`);
    grandTotal += res.totalItems;
    totalApproved += appCount;
    totalRegen += regCount;
    totalRejected += rejCount;
  }

  console.log('\n=== RESUMEN GLOBAL EN SECO ===');
  console.log(`Total evaluadas:  ${grandTotal} (esperadas: 19)`);
  console.log(`Total aprobadas:  ${totalApproved} (esperadas: 13)`);
  console.log(`Total regen:      ${totalRegen} (esperadas: 3)`);
  console.log(`Total rechazadas: ${totalRejected} (esperadas: 3)`);
}

main().catch(err => {
  console.error('Error en prueba en seco:', err);
  process.exit(1);
});
