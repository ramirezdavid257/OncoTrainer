import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { loadPipelineConfig } from '../pipeline/src/config/env';
import { applyVerdict } from '../pipeline/src/review/verdictApplier';

const verdictFiles = [
  'docs/review/rh-her2neg-temprano/2026-11-06-veredicto-regeneradas-y-tiers.json',
  'docs/review/her2-metastasico/2026-11-06-veredicto-regeneradas-y-tiers.json',
  'docs/review/tn-metastasico/2026-11-06-veredicto-regeneradas-y-tiers.json'
];

const retiredIds = [
  '123ee13e',
  'f7d934ce',
  '6052605b',
  'e3183cc0',
  'c0288ae6'
];

const approvedIds = [
  'cd9beb56',
  'c53b3af3',
  '60e3488a'
];

async function runDry() {
  console.log('=== PASO 1A: EJECUCIÓN EN SECO (--dry-run) DE VEREDICTOS 2026-11-06 ===\n');

  for (const relPath of verdictFiles) {
    const fullPath = path.resolve(process.cwd(), relPath);
    console.log(`Verificando en seco: ${relPath}...`);
    const result = await applyVerdict(fullPath, { dryRun: true });
    console.log(`  ✓ En seco OK | Piezas: ${result.totalPieces} | Aprobadas: ${result.approvedCount} | Regen: ${result.regenCount} | Rechazadas: ${result.rejectedCount}`);
  }
  console.log('\n✓ Ejecución en seco completada sin errores.');
}

async function runReal() {
  const cfg = loadPipelineConfig();
  const supabase = createClient(cfg.supabaseUrl, cfg.supabaseServiceRoleKey);

  console.log('\n=== PASO 1B: APLICACIÓN REAL DE VEREDICTOS 2026-11-06 ===\n');

  const { count: countBefore } = await supabase
    .from('questions_public')
    .select('*', { count: 'exact', head: true });
  console.log(`Preguntas publicadas ANTES: ${countBefore} (esperado: 238)`);

  let totalApproved = 0;
  let totalRegen = 0;

  for (const relPath of verdictFiles) {
    const fullPath = path.resolve(process.cwd(), relPath);
    console.log(`Aplicando veredicto: ${relPath}...`);
    const result = await applyVerdict(fullPath, { dryRun: false });
    totalApproved += result.approvedCount;
    totalRegen += result.regenCount;
    console.log(`  ✓ Aplicado | Piezas: ${result.totalPieces} | Aprobadas: ${result.approvedCount} | Regen: ${result.regenCount}`);
  }

  const { count: countAfter } = await supabase
    .from('questions_public')
    .select('*', { count: 'exact', head: true });
  console.log(`\n========================================`);
  console.log(`Preguntas publicadas DESPUÉS: ${countAfter}`);
  console.log(`Esperado: 238 + 3 (aprobadas) - 5 (despublicadas a regen) = 236`);
  console.log(`Diferencia neta: ${Number(countAfter) - Number(countBefore)}`);
  console.log(`========================================\n`);

  // Comprobar que las 5 retiradas YA NO ESTÁN en questions_public
  console.log('Verificando que las 5 piezas en changes_requested no estén en questions_public:');
  const { data: publicRows } = await supabase.from('questions_public').select('id');
  const publicIdSet = new Set((publicRows || []).map(r => r.id.slice(0, 8)));

  let allRetiredGone = true;
  for (const shortId of retiredIds) {
    const isPresent = publicIdSet.has(shortId);
    console.log(`  - Pieza ${shortId}: ${isPresent ? '❌ PRESENTE EN questions_public (ERROR)' : '✓ AUSENTE de questions_public (OK)'}`);
    if (isPresent) allRetiredGone = false;
  }

  // Comprobar que las 3 aprobadas SÍ ESTÁN en questions_public
  console.log('\nVerificando que las 3 piezas aprobadas SÍ estén en questions_public:');
  let allApprovedPresent = true;
  for (const shortId of approvedIds) {
    const isPresent = publicIdSet.has(shortId);
    console.log(`  - Pieza ${shortId}: ${isPresent ? '✓ PRESENTE en questions_public (OK)' : '❌ NO ENCONTRADA (ERROR)'}`);
    if (!isPresent) allApprovedPresent = false;
  }

  if (countAfter === 236 && allRetiredGone && allApprovedPresent) {
    console.log('\n🎉 RECONCILIACIÓN Y VERIFICACIÓN EXITOSA: Exactamente 236 publicadas.');
  } else {
    console.error('\n❌ ERROR EN LA RECONCILIACIÓN.');
    process.exit(1);
  }
}

async function main() {
  await runDry();
  await runReal();
}

main().catch(console.error);
