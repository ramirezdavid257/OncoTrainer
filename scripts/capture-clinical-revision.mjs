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

  // 1. Iniciar sesión como editor
  console.log('[capture] Iniciando sesión como editor...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.fill('#test-email-input', 'ramirezdavid257+editor@gmail.com');
  await page.fill('#test-password-input', 'MMkkoopp111222!!');
  await page.click('button[type="submit"]');
  await page.waitForURL(url => url.pathname.includes('/inicio'), { timeout: 10000 });
  console.log('[capture] Sesión iniciada correctamente.');

  // 2. Captura de ensayo APT en /admin/ensayos
  console.log('[capture] Navegando a /admin/ensayos...');
  await page.goto('http://localhost:3000/admin/ensayos', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Buscar y hacer clic en el botón de APT si está disponible en la lista
  const aptItem = page.locator('button:has-text("APT")').first();
  if (await aptItem.count() > 0) {
    console.log('[capture] Seleccionando ensayo APT en la cola...');
    await aptItem.click();
    await page.waitForTimeout(1500);
  }

  const aptPath = path.join(SCREENSHOT_DIR, 'mobile-admin-ensayos-apt.png');
  await page.screenshot({ path: aptPath, fullPage: false });
  console.log(`[capture] Captura APT guardada: ${aptPath}`);

  // Alternar a evidencia y controles de APT
  const evidenceBtn = page.locator('button:has-text("Evidencia y controles")');
  if (await evidenceBtn.count() > 0) {
    await evidenceBtn.click();
    await page.waitForTimeout(1000);
    const aptEvidencePath = path.join(SCREENSHOT_DIR, 'mobile-admin-ensayos-apt-evidence.png');
    await page.screenshot({ path: aptEvidencePath, fullPage: false });
    console.log(`[capture] Captura APT evidencia guardada: ${aptEvidencePath}`);
  }

  // 3. Captura del caso clínico editado (3.1) en /admin
  console.log('[capture] Navegando a /admin (casos y preguntas)...');
  await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Filtrar o buscar el caso "HER2+ con enfermedad residual invasiva tras neoadyuvancia"
  const caseItem = page.locator('button:has-text("residual invasiva tras neoadyuvancia")').first();
  if (await caseItem.count() > 0) {
    console.log('[capture] Seleccionando caso clínico editado 3.1...');
    await caseItem.click();
    await page.waitForTimeout(1500);
  }

  // Asegurar pestaña "Vista de residente"
  const residentViewBtn = page.locator('button:has-text("Vista de residente")');
  if (await residentViewBtn.count() > 0) {
    await residentViewBtn.click();
    await page.waitForTimeout(1000);
  }

  const casePreviewPath = path.join(SCREENSHOT_DIR, 'mobile-caso-editado-preview.png');
  await page.screenshot({ path: casePreviewPath, fullPage: false });
  console.log(`[capture] Captura caso editado guardada: ${casePreviewPath}`);

  // Alternar a evidencia y controles del caso editado
  if (await evidenceBtn.count() > 0) {
    await evidenceBtn.click();
    await page.waitForTimeout(1000);
    const caseEvidencePath = path.join(SCREENSHOT_DIR, 'mobile-caso-editado-evidence.png');
    await page.screenshot({ path: caseEvidencePath, fullPage: false });
    console.log(`[capture] Captura caso editado controles guardada: ${caseEvidencePath}`);
  }

  await browser.close();
  console.log('[capture] Proceso completado exitosamente.');
}

run().catch(err => {
  console.error('[capture] Error:', err);
  process.exit(1);
});
