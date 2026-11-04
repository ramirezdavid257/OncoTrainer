import { runGenerateOla2 } from '../src/generator/ola2Generator';

async function main() {
  const specificScenario = process.argv[2];
  const dryRun = process.argv.includes('--dry-run');
  await runGenerateOla2({ scenario: specificScenario, dryRun });
}

main().catch((err) => {
  console.error('Error fatal:', err);
  process.exit(1);
});
