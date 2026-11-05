import { chromium } from 'playwright';
import { preview } from 'vite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const repoOutDir = path.resolve(__dirname, '../docs/handoff/screenshots');
const artifactOutDir = 'C:\\Users\\David Ramirez\\.gemini\\antigravity\\brain\\99f988d8-06ed-4a67-99d0-244cbba5457a\\screenshots';

for (const dir of [repoOutDir, artifactOutDir]) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function saveScreenshot(page, filename, selector = null) {
  const repoPath = path.join(repoOutDir, filename);
  const artifactPath = path.join(artifactOutDir, filename);

  if (selector) {
    const el = await page.$(selector);
    if (el) {
      await el.screenshot({ path: repoPath });
    } else {
      await page.screenshot({ path: repoPath, fullPage: true });
    }
  } else {
    await page.screenshot({ path: repoPath, fullPage: true });
  }

  fs.copyFileSync(repoPath, artifactPath);
  console.log(`[Screenshot] Guardado: ${filename}`);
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
    console.log('3. Navegando a la app y autenticando...');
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

    // ==========================================
    // CAPTURAS F5.1: CATÁLOGO DE RUTAS
    // ==========================================
    console.log('4. Capturando Catálogo de Rutas F5.1 (/aprender)...');
    await page.goto(`${serverUrl}/aprender`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    // 4.1 Móvil 390 px - Claro
    await page.setViewportSize({ width: 390, height: 844 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f5-catalogo-390-claro.png');

    // 4.2 Móvil 390 px - Oscuro
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f5-catalogo-390-oscuro.png');

    // 4.3 Tableta / Escritorio 1180 px - Claro
    await page.setViewportSize({ width: 1180, height: 820 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f5-catalogo-1180-claro.png');

    // 4.4 Tableta / Escritorio 1180 px - Oscuro
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f5-catalogo-1180-oscuro.png');

    // ==========================================
    // CAPTURAS F5.3: LECTOR DE CAPÍTULOS
    // ==========================================
    console.log('5. Capturando Lector de Capítulos F5.3...');
    // Clic en "Iniciar Ruta" o "Continuar Ruta" de her2-temprano
    const startRouteBtn = await page.$('[data-testid="start-route-btn-her2-temprano"]');
    if (startRouteBtn) {
      await startRouteBtn.click();
    } else {
      // Fallback si ya estamos en ruta
    }
    await page.waitForTimeout(1500);

    // 5.1 Móvil 390 px - Claro
    await page.setViewportSize({ width: 390, height: 844 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f5-capitulo-390-claro.png');

    // 5.2 Móvil 390 px - Oscuro
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f5-capitulo-390-oscuro.png');

    // 5.3 Tableta / Escritorio 1180 px - Claro
    await page.setViewportSize({ width: 1180, height: 820 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f5-capitulo-1180-claro.png');

    // 5.4 Tableta / Escritorio 1180 px - Oscuro
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f5-capitulo-1180-oscuro.png');

    // ==========================================
    // CAPTURAS F5.2: ALGORITMO CLÍNICO GLOBAL
    // ==========================================
    console.log('6. Capturando Algoritmo Clínico Global F5.2...');
    const openAlgoBtn = await page.$('[data-testid="open-full-algorithm-btn"]');
    if (openAlgoBtn) {
      await openAlgoBtn.click();
    }
    await page.waitForTimeout(1500);

    // 6.1 Móvil 390 px - Claro
    await page.setViewportSize({ width: 390, height: 844 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f5-algoritmo-390-claro.png');

    // 6.2 Móvil 390 px - Oscuro
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f5-algoritmo-390-oscuro.png');

    // 6.3 Tableta / Escritorio 1180 px - Claro
    await page.setViewportSize({ width: 1180, height: 820 });
    await setTheme(page, 'claro');
    await saveScreenshot(page, 'f5-algoritmo-1180-claro.png');

    // 6.4 Tableta / Escritorio 1180 px - Oscuro
    await setTheme(page, 'oscuro');
    await saveScreenshot(page, 'f5-algoritmo-1180-oscuro.png');

    // 6.5 Captura del componente Algoritmo renderizado específico (f5-algoritmo-her2-temprano.png)
    await saveScreenshot(page, 'f5-algoritmo-her2-temprano.png', '[data-testid="algorithm-renderer"]');

    console.log('✓ Todas las capturas de F5 se generaron exitosamente.');
  } finally {
    await browser.close();
    server.httpServer.close();
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
