import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const scriptPath = path.resolve(__dirname, '../../scripts/build-tokens.ts');
const cssPath = path.resolve(__dirname, '../src/design-system/tokens.css');

if (fs.existsSync(scriptPath)) {
  try {
    execSync(`npx tsx "${scriptPath}"`, { stdio: 'inherit' });
  } catch {
    if (fs.existsSync(cssPath)) {
      console.log('[build-tokens] Usando tokens.css existente.');
    } else {
      process.exit(1);
    }
  }
} else if (fs.existsSync(cssPath)) {
  console.log('[build-tokens] Usando tokens.css existente (entorno aislado).');
} else {
  console.error('[build-tokens] Error: no existe tokens.css.');
  process.exit(1);
}
