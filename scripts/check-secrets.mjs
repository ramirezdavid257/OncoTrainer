import fs from 'node:fs';
import { execSync } from 'node:child_process';
import path from 'node:path';

// Variables estrictamente confidenciales que no deben figurar en el repositorio Git
const SECRET_KEY_PATTERNS = [/KEY$/, /PASSWORD$/, /SECRET$/, /TOKEN$/];

const envFiles = ['app/.env.local', 'pipeline/.env.local'];
const secrets = [];

for (const envFile of envFiles) {
  const fullPath = path.resolve(envFile);
  if (!fs.existsSync(fullPath)) continue;

  const envContent = fs.readFileSync(fullPath, 'utf8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const keyName = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');

      const isSecret = SECRET_KEY_PATTERNS.some((pattern) => pattern.test(keyName));
      const isMock = val.startsWith('mock-') || val === 'sb_publishable';
      if (isSecret && val.length > 5 && !isMock) {
        secrets.push({ keyName, val });
      }
    }
  }
}

console.log(`Verificando ${secrets.length} credenciales secretas contra el repositorio Git...`);
let leaked = false;

for (const { keyName, val } of secrets) {
  try {
    // Escapar para git grep
    const escaped = val.replace(/"/g, '\\"');
    const result = execSync(`git grep -F "${escaped}"`, { encoding: 'utf8' });
    if (result.trim()) {
      console.error(`ALERTA: Credencial secreta (${keyName}) encontrada en Git:\n`, result);
      leaked = true;
    }
  } catch {
    // Si no hay coincidencias, git grep retorna código no-cero (comportamiento esperado)
  }
}

if (!leaked) {
  console.log('SEGURIDAD CONFIRMADA: Cero credenciales secretas en archivos rastreados por Git.');
  process.exit(0);
} else {
  console.error('FALLO DE SEGURIDAD: Credenciales detectadas en Git.');
  process.exit(1);
}
