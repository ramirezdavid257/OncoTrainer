import fs from 'node:fs';
import { executeRemoteSql } from './remote-sql';

async function main() {
  console.log('=== Aplicando migración 20261106000100_two_tier_model.sql en el remoto ===');
  const sql = fs.readFileSync('supabase/migrations/20261106000100_two_tier_model.sql', 'utf8');

  console.log('SQL a ejecutar:\n', sql);
  const result = await executeRemoteSql(sql);
  console.log('\nResultado de ejecución:', result);

  // Verificar la restricción en remote
  const checkConstraint = await executeRemoteSql(`
    SELECT conname, pg_get_constraintdef(c.oid)
    FROM pg_constraint c
    JOIN pg_class t ON c.conrelid = t.oid
    WHERE t.relname = 'questions' AND conname = 'questions_active_tier_check';
  `);
  console.log('\nRestricción verificada en el remoto:');
  console.table(checkConstraint);

  // Verificar default_tier en profiles
  const checkProfiles = await executeRemoteSql(`
    SELECT column_name, column_default
    FROM information_schema.columns
    WHERE table_name = 'profiles' AND column_name = 'default_tier';
  `);
  console.log('\nDefault de profiles.default_tier:');
  console.table(checkProfiles);

  console.log('\n¡Migración 20261106000100 aplicada con éxito en el remoto!');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
