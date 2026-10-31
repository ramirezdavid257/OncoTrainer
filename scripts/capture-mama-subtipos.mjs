import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve('docs/handoff/screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function run() {
  console.log('[capture] Iniciando Chrome headless...');
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  const mobileContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true
  });
  const page = await mobileContext.newPage();

  // 1. Iniciar sesión como residente para practicar
  console.log('[capture] Iniciando sesión...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  console.log('[capture] URL inicial:', page.url());

  try {
    await page.waitForSelector('#test-email-input', { timeout: 4000 });
    console.log('[capture] Formulario de login encontrado. Ingresando credenciales...');
    await page.fill('#test-email-input', 'resident@test');
    await page.fill('#test-password-input', 'test1234');
    await page.click('button[type="submit"]');
    await page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => {});
    await page.waitForTimeout(2000);
  } catch (e) {
    console.log('[capture] No se requirió login directo o ya hay sesión:', e.message);
  }
  console.log('[capture] URL tras submit:', page.url());

  // 2. Navegar a /practicar
  console.log('[capture] Navegando a /practicar...');
  await page.goto('http://localhost:3000/practicar', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  console.log('[capture] URL en /practicar:', page.url());

  // Esperar a que el selector de subtipos cargue
  await page.waitForSelector('[data-testid="breast-subtype-section"]', { timeout: 10000 });
  console.log('[capture] Sección de subtipos cargada.');

  // Captura 1: Selector de práctica móvil mostrando los 5 subtipos moleculares y estadios
  const selectorScreenshot = path.join(SCREENSHOT_DIR, 'mobile-practice-subtype-selector-390px.png');
  await page.screenshot({ path: selectorScreenshot, fullPage: true });
  console.log('[capture] Guardado:', selectorScreenshot);

  // Iniciar práctica
  console.log('[capture] Haciendo clic en Comenzar práctica...');
  const startBtn = page.locator('button:has-text("Comenzar práctica")').first();
  await startBtn.click();
  await page.waitForTimeout(2000);

  // Esperar a que se renderice el caso y el badge de subtipo
  await page.waitForSelector('[data-testid="case-subtype-badges"]', { timeout: 10000 });
  console.log('[capture] Caso y badge de subtipo encontrados.');

  // Captura 2: Caso clínico móvil con badge de subtipo molecular discreto
  const caseScreenshot = path.join(SCREENSHOT_DIR, 'mobile-case-subtype-badge-390px.png');
  await page.screenshot({ path: caseScreenshot, fullPage: false });
  console.log('[capture] Guardado:', caseScreenshot);

  await browser.close();
  console.log('[capture] Completado exitosamente.');
}

run().catch((err) => {
  console.error('[capture] Error:', err);
  process.exit(1);
});
