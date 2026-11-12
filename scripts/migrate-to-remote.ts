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
const REMOTE_KEY = remoteEnv.E2E_SUPABASE_SERVICE_ROLE_KEY;
const PROJECT_REF = 'zrkyigwdaubndlsmjcux';
const TOKEN = process.env.SUPABASE_ACCESS_TOKEN || remoteEnv.SUPABASE_ACCESS_TOKEN;
if (!TOKEN) {
  throw new Error('SUPABASE_ACCESS_TOKEN no encontrado en variables de entorno ni en app/.env.remote');
}

const localClient: SupabaseClient = createClient(LOCAL_URL, LOCAL_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

const remoteClient: SupabaseClient = createClient(REMOTE_URL, REMOTE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
});

async function executeRemoteSql(query: string): Promise<any> {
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

// Tablas clínicas y técnicas a migrar en orden estricto de dependencias FK
const CLINICAL_TABLES = [
  'blocks',
  'pathologies',
  'scenarios',
  'content_sources',
  'drugs',
  'generation_jobs',
  'trials',
  'trial_arms',
  'route_chapters',
  'verification_checks',
  'questions',
  'question_options',
  'question_trials',
  'flashcards',
  'review_events',
  'content_versions'
] as const;

// Tablas con triggers de inmutabilidad y gates de publicación que deben pausarse temporalmente durante el seed masivo
const TABLES_WITH_TRIGGERS = [
  'questions',
  'question_options',
  'trials',
  'flashcards',
  'route_chapters'
];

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
  const sortCol = (table === 'question_trials' || table === 'question_options') ? 'question_id' : table === 'content_versions' ? 'entity_id' : 'id';
  while (true) {
    const { data, error } = await client
      .from(table)
      .select('*')
      .order(sortCol, { ascending: true })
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

async function upsertBatch(
  client: SupabaseClient,
  table: string,
  rows: any[],
  validUserIds: Set<string>,
  validProfileIds: Set<string>,
  batchSize = 500
): Promise<number> {
  if (rows.length === 0) return 0;
  let inserted = 0;
  for (let i = 0; i < rows.length; i += batchSize) {
    const rawBatch = rows.slice(i, i + batchSize);
    // Omitir columnas calculadas/generadas automáticamente por PostgreSQL (search_vector) y limpiar actores de prueba locales
    const batch = rawBatch.map((r) => {
      const copy = { ...r };
      if ('search_vector' in copy) {
        delete copy.search_vector;
      }
      if (table === 'review_events' && copy.actor && !validUserIds.has(copy.actor)) {
        copy.actor = null;
      }
      if (table === 'content_versions' && copy.published_by && !validProfileIds.has(copy.published_by)) {
        copy.published_by = null;
      }
      return copy;
    });

    let onConflict = 'id';
    if (table === 'question_trials') onConflict = 'question_id,trial_id';
    if (table === 'question_options') onConflict = 'question_id,letter';
    if (table === 'content_versions') onConflict = 'entity_type,entity_id,version';

    const { error } = await client
      .from(table)
      .upsert(batch, { onConflict });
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

  // 2. Si es ejecución real, desactivar triggers de usuario durante la carga masiva y limpiar taxonomía semilla vacía
  const validUserIds = new Set<string>();
  const validProfileIds = new Set<string>();

  if (!dryRun) {
    const authUsers = await executeRemoteSql('SELECT id FROM auth.users;');
    (authUsers || []).forEach((u: { id: string }) => validUserIds.add(u.id));

    const profiles = await executeRemoteSql('SELECT id FROM public.profiles;');
    (profiles || []).forEach((p: { id: string }) => validProfileIds.add(p.id));

    console.log(`Usuarios auth en remoto: ${validUserIds.size} | Perfiles en remoto: ${validProfileIds.size}`);

    console.log('--- Desactivando triggers de validación durante la carga inicial ---');
    for (const t of TABLES_WITH_TRIGGERS) {
      await executeRemoteSql(`ALTER TABLE public.${t} DISABLE TRIGGER USER;`);
    }
    console.log('Triggers desactivados temporalmente.\n');

    console.log('--- Habilitando inserción explícita de IDs en tablas con identidad ---');
    await executeRemoteSql('ALTER TABLE public.verification_checks ALTER COLUMN id SET GENERATED BY DEFAULT;');
    await executeRemoteSql('ALTER TABLE public.review_events ALTER COLUMN id SET GENERATED BY DEFAULT;');

    console.log('--- Limpiando taxonomía y fuentes de prueba semilla vacía en el remoto para sincronizar UUIDs canónicos ---');
    await executeRemoteSql('DELETE FROM public.scenarios;');
    await executeRemoteSql('DELETE FROM public.pathologies;');
    await executeRemoteSql('DELETE FROM public.blocks;');
    await executeRemoteSql('DELETE FROM public.content_sources;');
    console.log('Taxonomía y fuentes remotas preparadas para inserción limpia.\n');
  }

  const migrationAudit: Array<{
    tabla: string;
    filasLocal: number;
    filasRemotoAntes: number;
    filasRemotoDespues?: number;
    estado: string;
  }> = [];

  try {
    for (const table of CLINICAL_TABLES) {
      process.stdout.write(`Consultando '${table}'... `);
      const localRows = await fetchAll(localClient, table);
      const remoteRowsBefore = await fetchAll(remoteClient, table);
      console.log(`Local: ${localRows.length} | Remoto actual: ${remoteRowsBefore.length}`);

      if (!dryRun) {
        if (localRows.length > 0) {
          process.stdout.write(`  -> Migrando ${localRows.length} filas a remoto... `);
          await upsertBatch(remoteClient, table, localRows, validUserIds, validProfileIds);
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
  } finally {
    // 3. Reactivar siempre los triggers de usuario al terminar o ante cualquier error
    if (!dryRun) {
      console.log('\n--- Reactivando triggers de validación e inmutabilidad ---');
      for (const t of TABLES_WITH_TRIGGERS) {
        await executeRemoteSql(`ALTER TABLE public.${t} ENABLE TRIGGER USER;`);
      }
      console.log('Triggers reactivados con éxito.');

      console.log('--- Sincronizando secuencias de IDs para tablas con identidad ---');
      await executeRemoteSql("SELECT setval(pg_get_serial_sequence('public.verification_checks', 'id'), coalesce(max(id), 1)) FROM public.verification_checks;");
      await executeRemoteSql("SELECT setval(pg_get_serial_sequence('public.review_events', 'id'), coalesce(max(id), 1)) FROM public.review_events;");
      console.log('Secuencias sincronizadas con éxito.\n');
    }
  }

  console.log('\n========================================================================');
  console.log('=== RESUMEN DE MIGRACIÓN: PARIDAD LOCAL vs REMOTO ===');
  console.log('========================================================================');
  console.table(migrationAudit);

  // 4. Verificación adicional de preguntas por estado y escenario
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

    console.log('\n--- Auditoría de Preguntas por Escenario (Local vs Remoto) ---');
    const { data: scs } = await localClient.from('scenarios').select('id, slug, name');
    const countByScenarioAndStatus = (rows: any[] | null, scId: string, st: string) => {
      return (rows || []).filter((r) => r.scenario_id === scId && r.status === st).length;
    };

    console.table(
      (scs || []).map((s) => ({
        Escenario: s.slug,
        'Local Pub': countByScenarioAndStatus(qLocal, s.id, 'published'),
        'Remoto Pub': countByScenarioAndStatus(qRemote, s.id, 'published'),
        'Local Regen': countByScenarioAndStatus(qLocal, s.id, 'changes_requested'),
        'Remoto Regen': countByScenarioAndStatus(qRemote, s.id, 'changes_requested')
      }))
    );
  }
}

main().catch((err) => {
  console.error('\n[ERROR EN MIGRACIÓN]:', err);
  process.exit(1);
});
