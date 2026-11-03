import { createClient, SupabaseClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

// Parsear variables de entorno de .env.local y .env.remote
function parseEnvFile(filePath: string): Record<string, string> {
  const result: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return result;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      result[key] = val;
    }
  }
  return result;
}

const localEnv = parseEnvFile(path.resolve(__dirname, '../app/.env.local'));
const remoteEnv = parseEnvFile(path.resolve(__dirname, '../app/.env.remote'));

const LOCAL_URL = localEnv.VITE_SUPABASE_URL || 'http://localhost:54321';
const LOCAL_KEY = localEnv.E2E_SUPABASE_SERVICE_ROLE_KEY || 'mock-local-service-key';

const REMOTE_URL = remoteEnv.VITE_SUPABASE_URL || 'https://zrkyigwdaubndlsmjcux.supabase.co';
const REMOTE_KEY = remoteEnv.E2E_SUPABASE_SERVICE_ROLE_KEY || 'REDACTED_SUPABASE_SECRET';

const localClient: SupabaseClient = createClient(LOCAL_URL, LOCAL_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const remoteClient: SupabaseClient = createClient(REMOTE_URL, REMOTE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

// Tablas clínicas y técnicas a migrar en orden estricto de dependencias FK
const CLINICAL_TABLES = [
  'scenarios',
  'content_sources',
  'drugs',
  'trials',
  'trial_arms',
  'route_chapters',
  'generation_jobs',
  'questions',
  'question_options',
  'question_trials',
  'flashcards',
  'verification_checks',
  'review_events',
  'content_versions'
] as const;

// Tablas terminantemente prohibidas de migrar (privacidad y perfilado de usuarios)
const FORBIDDEN_TABLES = [
  'users',
  'profiles',
  'user_activity',
  'user_answers',
  'user_xp',
  'user_streaks',
  'user_appeals'
];

async function fetchAll(client: SupabaseClient, table: string, pageSize = 500): Promise<any[]> {
  let all: any[] = [];
  let from = 0;
  while (true) {
    const { data, error } = await client
      .from(table)
      .select('*')
      .range(from, from + pageSize - 1);

    if (error) {
      throw new Error(`Error leyendo tabla '${table}' en rango ${from}-${from + pageSize - 1}: ${error.message}`);
    }
    if (!data || data.length === 0) break;
    all = all.concat(data);
    if (data.length < pageSize) break;
    from += pageSize;
  }
  return all;
}

async function upsertBatch(client: SupabaseClient, table: string, rows: any[], batchSize = 100): Promise<number> {
  if (rows.length === 0) return 0;
  let inserted = 0;
  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    const { error } = await client.from(table).upsert(batch, { onConflict: table === 'question_trials' ? 'question_id,trial_id' : 'id' });
    if (error) {
      throw new Error(`Error insertando lote en '${table}' (${i}-${i + batch.length}): ${error.message}`);
    }
    inserted += batch.length;
  }
  return inserted;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');

  console.log('========================================================================');
  console.log(`=== MIGRACIÓN REPRODUCIBLE DE CONTENIDO: LOCAL (ot) -> REMOTO ===`);
  console.log(`Local:   ${LOCAL_URL}`);
  console.log(`Remoto:  ${REMOTE_URL}`);
  console.log(`Modo:    ${dryRun ? 'SIMULACIÓN (--dry-run)' : 'EJECUCIÓN REAL'}`);
  console.log('========================================================================\n');

  // 1. Verificación de seguridad: confirmar que ninguna tabla prohibida esté en la lista
  for (const t of CLINICAL_TABLES) {
    if (FORBIDDEN_TABLES.some((f) => t.includes(f))) {
      throw new Error(`[VIOLACIÓN DE SEGURIDAD]: La tabla ${t} contiene datos de usuario y está prohibida.`);
    }
  }

  const migrationAudit: Array<{
    tabla: string;
    filasLocal: number;
    filasRemotoAntes: number;
    filasRemotoDespues?: number;
    estado: string;
  }> = [];

  for (const table of CLINICAL_TABLES) {
    process.stdout.write(`Consultando '${table}'... `);
    const localRows = await fetchAll(localClient, table);
    const remoteRowsBefore = await fetchAll(remoteClient, table);
    console.log(`Local: ${localRows.length} | Remoto actual: ${remoteRowsBefore.length}`);

    if (!dryRun) {
      if (localRows.length > 0) {
        process.stdout.write(`  -> Migrando ${localRows.length} filas a remoto... `);
        await upsertBatch(remoteClient, table, localRows);
        const remoteRowsAfter = await fetchAll(remoteClient, table);
        console.log(`Completado. Remoto nuevo: ${remoteRowsAfter.length}`);
        migrationAudit.push({
          tabla: table,
          filasLocal: localRows.length,
          filasRemotoAntes: remoteRowsBefore.length,
          filasRemotoDespues: remoteRowsAfter.length,
          estado: localRows.length === remoteRowsAfter.length ? 'PARIDAD EXACTA' : 'VERIFICAR'
        });
      } else {
        migrationAudit.push({
          tabla: table,
          filasLocal: 0,
          filasRemotoAntes: remoteRowsBefore.length,
          filasRemotoDespues: remoteRowsBefore.length,
          estado: 'SIN FILAS'
        });
      }
    } else {
      migrationAudit.push({
        tabla: table,
        filasLocal: localRows.length,
        filasRemotoAntes: remoteRowsBefore.length,
        estado: 'PENDIENTE (--dry-run)'
      });
    }
  }

  console.log('\n========================================================================');
  console.log('=== RESUMEN DE MIGRACIÓN: PARIDAD LOCAL vs REMOTO ===');
  console.log('========================================================================');
  console.table(migrationAudit);

  // Verificación adicional de preguntas por estado y escenario
  if (!dryRun) {
    console.log('\n--- Auditoría de Preguntas por Estado (Local vs Remoto) ---');
    const { data: qLocal } = await localClient.from('questions').select('status, scenario_id');
    const { data: qRemote } = await remoteClient.from('questions').select('status, scenario_id');

    const countByStatus = (rows: any[] | null) => {
      const counts: Record<string, number> = {};
      for (const r of rows || []) {
        counts[r.status] = (counts[r.status] || 0) + 1;
      }
      return counts;
    };

    const statusLocal = countByStatus(qLocal);
    const statusRemote = countByStatus(qRemote);

    const allStatuses = Array.from(new Set([...Object.keys(statusLocal), ...Object.keys(statusRemote)]));
    console.table(
      allStatuses.map((st) => ({
        Estado: st,
        'Local (ot)': statusLocal[st] || 0,
        Remoto: statusRemote[st] || 0,
        Coinciden: statusLocal[st] === statusRemote[st] ? 'SÍ' : 'NO'
      }))
    );
  }
}

main().catch((err) => {
  console.error('\n[ERROR EN MIGRACIÓN]:', err);
  process.exit(1);
});
