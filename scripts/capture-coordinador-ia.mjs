import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const SCREENSHOT_DIR = path.resolve('docs/handoff/screenshots');
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

// Cargar credenciales desde app/.env.local
const envPath = path.resolve('app/.env.local');
const envVars = {};
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      envVars[trimmed.slice(0, eqIdx).trim()] = trimmed.slice(eqIdx + 1).trim();
    }
  }
}
const resEmail = envVars.E2E_RESIDENT_EMAIL || 'ramirezdavid257+resident@gmail.com';
const resPassword = envVars.E2E_RESIDENT_PASSWORD || '';
const edEmail = envVars.E2E_EDITOR_EMAIL || 'ramirezdavid257+editor@gmail.com';
const edPassword = envVars.E2E_EDITOR_PASSWORD || '';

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
  console.log('[capture] Iniciando sesión como residente...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  console.log('[capture] URL inicial:', page.url());
  await page.fill('#test-email-input', resEmail);
  await page.fill('#test-password-input', resPassword);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);
  console.log('[capture] URL tras submit:', page.url());

  // 2. Navegar a /practicar
  console.log('[capture] Navegando a /practicar...');
  await page.goto('http://localhost:3000/practicar', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Iniciar práctica
  const startBtn = page.locator('button:has-text("Comenzar práctica"), button:has-text("Comenzar")').first();
  if (await startBtn.count() > 0) {
    console.log('[capture] Iniciando práctica...');
    await startBtn.click();
    await page.waitForTimeout(2000);
  }

  // Capturar vista de residente con distintivo Coordinador IA y botón Apelar
  const practicePath = path.join(SCREENSHOT_DIR, 'mobile-caso-coordinador-ia-badge.png');
  await page.screenshot({ path: practicePath, fullPage: false });
  console.log(`[capture] Captura práctica guardada: ${practicePath}`);

  // Probar botón de apelar
  const appealBtn = page.locator('button:has-text("Apelar")').first();
  if (await appealBtn.count() > 0) {
    console.log('[capture] Haciendo clic en Apelar para verificar feedback/toast...');
    await appealBtn.click();
    await page.waitForTimeout(1000);
    const appealToastPath = path.join(SCREENSHOT_DIR, 'mobile-caso-apelacion-toast.png');
    await page.screenshot({ path: appealToastPath, fullPage: false });
    console.log(`[capture] Captura apelación toast guardada: ${appealToastPath}`);
  }

  // 3. Cerrar sesión e iniciar como editor para revisar /admin
  console.log('[capture] Limpiando sesión e iniciando como editor...');
  await mobileContext.clearCookies();
  await page.evaluate(() => localStorage.clear());
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.fill('#test-email-input', edEmail);
  await page.fill('#test-password-input', edPassword);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(3000);

  // 4. Navegar a /admin
  console.log('[capture] Navegando a /admin...');
  await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Si estamos en vista de pieza individual, volver a resumen de cola
  const queueSummaryBtn = page.locator('button:has-text("Ver resumen de cola")').first();
  if (await queueSummaryBtn.count() > 0) {
    console.log('[capture] Volviendo a vista de lista / resumen de cola...');
    await queueSummaryBtn.click();
    await page.waitForTimeout(1500);
  }

  // Filtrar por publicación "Publicado" para ver piezas aprobadas
  const selects = page.locator('select');
  const count = await selects.count();
  console.log(`[capture] Encontrados ${count} filtros select en la cola.`);
  for (let i = 0; i < count; i++) {
    const sel = selects.nth(i);
    const options = await sel.innerText();
    if (options.includes('Publicado')) {
      await sel.selectOption({ label: 'Publicado' });
      await page.waitForTimeout(1000);
      break;
    }
  }

  // Cambiar a vista de tarjetas en mobile para apreciar badge "Revisado por: Coordinador IA"
  const cardsBtn = page.locator('button:has-text("Tarjetas")').first();
  if (await cardsBtn.count() > 0) {
    await cardsBtn.click();
    await page.waitForTimeout(1000);
  }

  const adminCardsPath = path.join(SCREENSHOT_DIR, 'mobile-admin-cards-coordinador-ia.png');
  await page.screenshot({ path: adminCardsPath, fullPage: false });
  console.log(`[capture] Captura admin tarjetas guardada: ${adminCardsPath}`);

  // Cambiar de vuelta a tabla para captura móvil de la tabla
  const tableBtn = page.locator('button:has-text("Tabla")').first();
  if (await tableBtn.count() > 0) {
    await tableBtn.click();
    await page.waitForTimeout(1000);
  }

  const adminPath = path.join(SCREENSHOT_DIR, 'mobile-admin-publication-mode-filter.png');
  await page.screenshot({ path: adminPath, fullPage: false });
  console.log(`[capture] Captura admin guardada: ${adminPath}`);

  // 5. Captura desktop a 1280px mostrando la tabla completa con la columna "Revisado por"
  console.log('[capture] Tomando captura desktop de la tabla admin...');
  const desktopContext = await browser.newContext({
    viewport: { width: 1280, height: 800 }
  });
  const desktopPage = await desktopContext.newPage();
  await desktopPage.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await desktopPage.fill('#test-email-input', edEmail);
  await desktopPage.fill('#test-password-input', edPassword);
  await desktopPage.click('button[type="submit"]');
  await desktopPage.waitForTimeout(3000);
  await desktopPage.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
  await desktopPage.waitForTimeout(2000);

  const desktopSummaryBtn = desktopPage.locator('button:has-text("Ver resumen de cola")').first();
  if (await desktopSummaryBtn.count() > 0) {
    await desktopSummaryBtn.click();
    await desktopPage.waitForTimeout(1500);
  }

  const desktopSelects = desktopPage.locator('select');
  const dCount = await desktopSelects.count();
  for (let i = 0; i < dCount; i++) {
    const sel = desktopSelects.nth(i);
    const options = await sel.innerText();
    if (options.includes('Publicado')) {
      await sel.selectOption({ label: 'Publicado' });
      await desktopPage.waitForTimeout(1000);
      break;
    }
  }

  const desktopTablePath = path.join(SCREENSHOT_DIR, 'desktop-admin-publication-mode-table.png');
  await desktopPage.screenshot({ path: desktopTablePath, fullPage: false });
  console.log(`[capture] Captura desktop admin guardada: ${desktopTablePath}`);
  await desktopContext.close();

  await browser.close();
  console.log('[capture] Capturas completadas.');
}

run().catch(err => {
  console.error('[capture] Error:', err);
  process.exit(1);
});
