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

export async function executeRemoteSql(query: string): Promise<any> {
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
    throw new Error(`Remote SQL error (${res.status}): ${JSON.stringify(json)}`);
  }
  return json;
}

async function main() {
  const customSql = process.argv.slice(2).join(' ').trim();
  const sql = customSql || `
    WITH latest_questions AS (
      SELECT DISTINCT ON (id) id, version, status, tier
      FROM questions
      ORDER BY id, version DESC
    )
    SELECT status, tier, count(*)
    FROM latest_questions
    GROUP BY status, tier
    ORDER BY status, tier;
  `;

  console.log('Running query:\n', sql);
  const result = await executeRemoteSql(sql);
  console.log('\nResult:');
  console.table(result);
}

if (require.main === module) {
  main().catch(console.error);
}
