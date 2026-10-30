import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve('docs/handoff/screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function run() {
  console.log('[capture] Iniciando Chrome con Playwright...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  // 1. Contexto de Escritorio (1366 x 900)
  console.log('[capture] Creando contexto de escritorio (1366x900)...');
  const desktopContext = await browser.newContext({
    viewport: { width: 1366, height: 900 }
  });
  const desktopPage = await desktopContext.newPage();
  desktopPage.on('console', msg => console.log('PAGE LOG:', msg.text()));
  desktopPage.on('pageerror', err => console.log('PAGE ERROR:', err.message));

  console.log('[capture] Navegando a http://localhost:3000/...');
  await desktopPage.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

  // Iniciar sesión con formulario de desarrollo
  console.log('[capture] Iniciando sesión como editor...');
  await desktopPage.fill('#test-email-input', 'ramirezdavid257+editor@gmail.com');
  await desktopPage.fill('#test-password-input', 'MMkkoopp111222!!');
  await desktopPage.click('button[type="submit"]');

  // Esperar a que la página reaccione y cambie a /inicio
  await desktopPage.waitForURL(url => url.pathname.includes('/inicio'), { timeout: 10000 });
  console.log('[capture] Login exitoso en escritorio, URL:', desktopPage.url());

  // Navegar a /admin/ensayos
  console.log('[capture] Navegando a /admin/ensayos en escritorio...');
  await desktopPage.goto('http://localhost:3000/admin/ensayos', { waitUntil: 'networkidle' });
  await desktopPage.waitForTimeout(3000);
  console.log('[capture] URL en admin:', desktopPage.url());

  const desktopPath = path.join(SCREENSHOT_DIR, 'desktop-admin-ensayos.png');
  await desktopPage.screenshot({ path: desktopPath, fullPage: false });
  console.log(`[capture] Captura de escritorio guardada: ${desktopPath}`);

  // 2. Contexto Móvil (390 x 844 - iPhone 12 / 13 / 14 standard 390px)
  console.log('[capture] Creando contexto móvil (390x844)...');
  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const mobilePage = await mobileContext.newPage();
  mobilePage.on('console', msg => console.log('MOBILE LOG:', msg.text()));
  mobilePage.on('pageerror', err => console.log('MOBILE ERROR:', err.message));

  console.log('[capture] Login en móvil...');
  await mobilePage.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await mobilePage.fill('#test-email-input', 'ramirezdavid257+editor@gmail.com');
  await mobilePage.fill('#test-password-input', 'MMkkoopp111222!!');
  await mobilePage.click('button[type="submit"]');
  await mobilePage.waitForURL(url => url.pathname.includes('/inicio'), { timeout: 10000 });
  console.log('[capture] Login exitoso en móvil, URL:', mobilePage.url());

  console.log('[capture] Navegando a /admin/ensayos en móvil...');
  await mobilePage.goto('http://localhost:3000/admin/ensayos', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(3000);

  const mobileResidentPath = path.join(SCREENSHOT_DIR, 'mobile-admin-ensayos.png');
  await mobilePage.screenshot({ path: mobileResidentPath, fullPage: false });
  console.log(`[capture] Captura móvil guardada: ${mobileResidentPath}`);

  // Alternar a pestaña de "Evidencia y controles" para ver el abstract resaltado
  console.log('[capture] Alternando a pestaña "Evidencia y controles"...');
  const evidenceTabBtn = mobilePage.locator('button:has-text("Evidencia y controles")');
  if (await evidenceTabBtn.count() > 0) {
    await evidenceTabBtn.click();
    await mobilePage.waitForTimeout(1000);
    const mobileEvidencePath = path.join(SCREENSHOT_DIR, 'mobile-admin-ensayos-evidence.png');
    await mobilePage.screenshot({ path: mobileEvidencePath, fullPage: false });
    console.log(`[capture] Captura móvil (evidencia) guardada: ${mobileEvidencePath}`);
  }

  await browser.close();
  console.log('[capture] Proceso de captura finalizado con éxito.');
}

run().catch((err) => {
  console.error('[capture] Error:', err);
  process.exit(1);
});
