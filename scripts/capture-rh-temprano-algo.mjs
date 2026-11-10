import { chromium } from 'playwright';
import { preview } from 'vite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const reviewOutDir = path.resolve(__dirname, '../docs/review/rh-her2neg-temprano');
const repoHandoffDir = path.resolve(__dirname, '../docs/handoff/screenshots');
const artifactOutDir = 'C:\\Users\\David Ramirez\\.gemini\\antigravity\\brain\\b9aed9e8-7daa-4ad4-8c27-f7ca1b1adf87\\screenshots';

for (const dir of [reviewOutDir, repoHandoffDir, artifactOutDir]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename, selector = null) {
  const reviewPath = path.join(reviewOutDir, filename);
  const repoPath = path.join(repoHandoffDir, filename);
  const artifactPath = path.join(artifactOutDir, filename);

  if (selector) {
    const el = await page.$(selector);
    if (el) {
      await el.screenshot({ path: reviewPath });
    } else {
      await page.screenshot({ path: reviewPath, fullPage: true });
    }
  } else {
    await page.screenshot({ path: reviewPath, fullPage: true });
  }

  fs.copyFileSync(reviewPath, repoPath);
  fs.copyFileSync(reviewPath, artifactPath);
  console.log(`[Screenshot] Guardado en review, handoff y artifacts: ${filename}`);
}

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    if (t === 'oscuro') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, theme);
  await page.waitForTimeout(400);
}

async function main() {
  console.log('1. Levantando servidor Vite Preview en puerto 4173...');
  const server = await preview({
    root: path.resolve(__dirname, '../app'),
    preview: { port: 4173 }
  });

  const serverUrl = 'http://localhost:4173';
  console.log(`Vite Preview corriendo en ${serverUrl}`);

  console.log('2. Iniciando navegador Chromium...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const page = await browser.newPage();

  try {
    console.log('3. Navegando a la app y autenticando con cuenta de pruebas...');
    await page.goto(serverUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    await page.evaluate(async () => {
      const sb = window.supabase;
      if (sb) {
        await sb.auth.signInWithPassword({
          email: 'coordinador-ia@oncotrainer.local',
          password: 'CoordinadorIA_pwd_2026_local'
        });
      }
    });
    await page.waitForTimeout(1500);

    // Navegar directamente a la vista de algoritmo para rh-adyuvante a 390 px
    console.log('4. Navegando al Algoritmo RH+/HER2- temprano (390 px)...');
    await page.setViewportSize({ width: 390, height: 844 });
    await setTheme(page, 'claro');
    await page.goto(`${serverUrl}/aprender?scenario=rh-adyuvante&view=algorithm`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);

    // Captura del algoritmo completo renderizado a 390 px
    await saveScreenshot(page, 'algoritmo-rh-temprano.png');

    console.log('✓ Captura de algoritmo-rh-temprano.png completada con éxito.');
  } finally {
    await browser.close();
    server.httpServer.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
