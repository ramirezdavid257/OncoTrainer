import { applyVerdict } from '../pipeline/src/review/verdictApplier';
import fs from 'node:fs';

async function main() {
  const verdictPath = 'docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00.json';
  const isReal = process.argv.includes('--real');

  console.log(`=== Aplicando veredicto: ${verdictPath} (Modo: ${isReal ? 'REAL' : 'DRY RUN'}) ===`);
  const res = await applyVerdict(verdictPath, { dryRun: !isReal });
  console.log(`Resultado:`, {
    totalItems: res.totalItems,
    approvedCount: res.approvedCount,
    editedAndApprovedCount: res.editedAndApprovedCount,
    reclassifiedCount: res.reclassifiedCount,
    rejectedCount: res.rejectedCount
  });

  const failures = res.details.filter(d => !d.success);
  if (failures.length > 0) {
    console.error('Fallas detectadas:', failures);
    process.exit(1);
  }

  console.log('Detalles:');
  for (const d of res.details) {
    console.log(`- [${d.id}] ${d.action} -> éxito: ${d.success}, nuevo id: ${d.newId}, versión: ${d.newVersion}`);
  }

  if (isReal) {
    const mdReport = `# Resultado de Aplicación de Veredicto · 1d9b9f00

- **Fecha:** ${new Date().toISOString()}
- **Archivo origen:** \`${verdictPath}\`
- **Total piezas:** ${res.totalItems}
- **Reclasificadas a recursos limitados:** ${res.reclassifiedCount}
- **Detalle de operaciones:**
${res.details.map(d => `  - Pieza \`${d.id}\` v3 → versión nueva \`${d.newVersion}\` (\`${d.newId}\`), status = \`published\`, tier = 3 (recursos limitados).`).join('\n')}
`;
    fs.writeFileSync('docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-resultado.md', mdReport, 'utf8');
    console.log('Reporte de resultado escrito en docs/review/her2-metastasico/2026-11-08-veredicto-1d9b9f00-resultado.md');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
