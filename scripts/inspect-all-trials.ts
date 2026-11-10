import { executeRemoteSql } from './remote-sql';

async function main() {
  const trials = await executeRemoteSql(`
    SELECT * FROM trials LIMIT 1;
  `);
  console.log('Columnas de trials:', Object.keys(trials[0]));
}

main().catch(console.error);
