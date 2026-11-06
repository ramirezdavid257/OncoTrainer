import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';
import { applyVerdict } from '../pipeline/src/review/verdictApplier';

const files = [
  'docs/review/rh-her2neg-temprano/2026-11-05-veredicto-regeneradas.json',
  'docs/review/tn-temprano/2026-11-05-veredicto-regeneradas.json',
  'docs/review/her2-metastasico/2026-11-05-veredicto-regeneradas.json',
  'docs/review/rh-her2neg-metastasico/2026-11-05-veredicto-regeneradas.json',
  'docs/review/tn-metastasico/2026-11-05-veredicto-regeneradas.json'
];

async function main() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  console.log('=== APLICACIÓN REAL DE VEREDICTOS DE REGENERADAS ===\n');

  const { count: beforeCount } = await supabase
    .from('questions_public')
    .select('*', { count: 'exact', head: true });
  console.log(`Preguntas publicadas ANTES de aplicar veredictos: ${beforeCount}`);

  let grandTotal = 0;
  let totalApproved = 0;
  let totalRegen = 0;
  let totalRejected = 0;

  for (const f of files) {
    const fullPath = path.resolve(process.cwd(), f);
    console.log(`\nAplicando veredictos: ${f}...`);
    const res = await applyVerdict(fullPath, { dryRun: false });
    console.log(`  ✓ Aplicado exitosamente.`);
    console.log(`  Total: ${res.totalItems} | Aprobadas: ${res.approved} | Regen: ${res.changesRequested} | Rechazadas: ${res.rejected}`);
    console.log(`  Archivo de resultado: ${res.resultMarkdownPath}`);
    grandTotal += res.totalItems;
    totalApproved += res.approved;
    totalRegen += res.changesRequested;
    totalRejected += res.rejected;
  }

  const { count: afterCount } = await supabase
    .from('questions_public')
    .select('*', { count: 'exact', head: true });
  console.log(`\n========================================`);
  console.log(`Preguntas publicadas DESPUÉS de aplicar: ${afterCount}`);
  console.log(`Incremento neto: +${(afterCount || 0) - (beforeCount || 0)} (esperado: +13)`);
  console.log(`========================================`);
  console.log(`Total evaluadas:  ${grandTotal} (esperadas: 19)`);
  console.log(`Total aprobadas:  ${totalApproved} (esperadas: 13)`);
  console.log(`Total regen:      ${totalRegen} (esperadas: 3)`);
  console.log(`Total rechazadas: ${totalRejected} (esperadas: 3)`);
}

main().catch(err => {
  console.error('Error aplicando veredictos:', err);
  process.exit(1);
});
