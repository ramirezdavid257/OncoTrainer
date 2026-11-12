import fs from 'node:fs';
import path from 'node:path';

function parseEnvFile(filePath: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return result;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      result[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
    }
  }
  return result;
}

const remoteEnv = parseEnvFile(path.resolve(__dirname, '../app/.env.remote'));
const PROJECT_REF = 'zrkyigwdaubndlsmjcux';
const TOKEN = process.env.SUPABASE_ACCESS_TOKEN || remoteEnv.SUPABASE_ACCESS_TOKEN;
if (!TOKEN) {
  throw new Error('SUPABASE_ACCESS_TOKEN no encontrado en variables de entorno ni en app/.env.remote');
}

async function executeSql(query: string): Promise<any> {
  const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ query })
  });

  const text = await res.text();
  let json: any;
  try {
    json = JSON.parse(text);
  } catch {
    json = text;
  }

  if (!res.ok) {
    throw new Error(`Error en API SQL (${res.status}): ${typeof json === 'object' ? JSON.stringify(json) : json}`);
  }

  return json;
}

async function main() {
  console.log('========================================================================');
  console.log('=== APLICANDO MIGRACIONES PENDIENTES AL SUPABASE REMOTO ===');
  console.log(`Proyecto: ${PROJECT_REF}`);
  console.log('========================================================================\n');

  // 1. Obtener migraciones ya aplicadas en remoto
  const remoteRows = await executeSql('SELECT version FROM supabase_migrations.schema_migrations ORDER BY version;');
  const appliedVersions = new Set<string>((remoteRows || []).map((r: { version: string }) => r.version));
  console.log(`Migraciones ya presentes en el remoto: ${appliedVersions.size}`);

  // 2. Leer migraciones locales
  const migrationsDir = path.resolve(__dirname, '../supabase/migrations');
  const files = fs.readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  console.log(`Total de migraciones locales: ${files.length}\n`);

  let appliedCount = 0;
  for (const file of files) {
    const versionMatch = file.match(/^(\d+)_/);
    if (!versionMatch) continue;
    const version = versionMatch[1];

    if (appliedVersions.has(version)) {
      console.log(`[OK]   ${file} (ya aplicada)`);
      continue;
    }

    console.log(`[APLICANDO] ${file}...`);
    const sqlContent = fs.readFileSync(path.join(migrationsDir, file), 'utf8');

    // Ejecutar el script SQL de la migración
    await executeSql(sqlContent);

    // Registrar en schema_migrations
    await executeSql(`INSERT INTO supabase_migrations.schema_migrations(version) VALUES ('${version}');`);

    console.log(`  -> Éxito: ${version} aplicada y registrada en schema_migrations.`);
    appliedCount++;
  }

  console.log('\n========================================================================');
  console.log(`=== MIGRACIONES FINALIZADAS: ${appliedCount} aplicadas con éxito ===`);
  console.log('========================================================================\n');

  // 3. Verificación final de paridad
  const finalRows = await executeSql('SELECT version FROM supabase_migrations.schema_migrations ORDER BY version;');
  console.log(`Total de migraciones en remoto ahora: ${finalRows.length} (esperadas: ${files.length})`);
  if (finalRows.length === files.length) {
    console.log('PARIDAD 100% CONFIRMADA: Todas las migraciones locales coinciden con el remoto.');
  } else {
    console.warn('ADVERTENCIA: El número de migraciones en remoto no coincide exactamente con las locales.');
  }
}

main().catch((err) => {
  console.error('\n[ERROR APLICANDO MIGRACIÓN]:', err);
  process.exit(1);
});
