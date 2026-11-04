import { chromium } from 'playwright';
import { preview } from 'vite';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outDir = path.resolve(__dirname, '../docs/handoff/screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}
const artifactDir = 'C:\\Users\\David Ramirez\\.gemini\\antigravity\\brain\\2c367ecf-6fb0-4c52-aba2-1e6ef595ed64';

async function main() {
  console.log('1. Levantando servidor Vite Preview en puerto 4173...');
  const server = await preview({
    root: path.resolve(__dirname, '../app'),
    preview: { port: 4173 }
  });

  const serverUrl = 'http://localhost:4173';
  console.log(`Vite Preview corriendo en ${serverUrl}`);

  console.log('2. Iniciando navegador Chromium a 390x844...');
  const browser = await chromium.launch({
    headless: true,
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
  });

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1'
  });

  const page = await context.newPage();

  try {
    // Paso 1: Cargar la app
    console.log('3. Navegando a la app...');
    await page.goto(serverUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1000);

    // Iniciar sesión con coordinador IA (válido en Supabase Auth y en profiles)
    console.log('4. Autenticando sesión con coordinador-ia@oncotrainer.local...');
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

    // Paso 2: Navegar a /practicar
    console.log('5. Navegando a /practicar...');
    await page.goto(`${serverUrl}/practicar`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    // Paso 3: Cambiar a la pestaña Flashcards
    console.log('6. Seleccionando modalidad Flashcards...');
    const flashcardTab = page.locator('button:has-text("Flashcards")');
    await flashcardTab.click();
    await page.waitForTimeout(1500);

    // Captura 1: Selector de mazos (05-flashcards-deck-selector-390px.png)
    console.log('7. Capturando 05-flashcards-deck-selector-390px.png...');
    await page.screenshot({ path: path.join(outDir, '05-flashcards-deck-selector-390px.png'), fullPage: true });
    console.log('-> 05-flashcards-deck-selector-390px.png guardado');

    // Paso 4: Iniciar repaso
    console.log('8. Iniciando sesión de repaso...');
    const reviewBtn = page.locator('button:has-text("Repasar")').first();
    await reviewBtn.click();
    await page.waitForTimeout(1500);

    // Captura 2: Anverso de la tarjeta (06-flashcards-anverso-390px.png)
    console.log('9. Capturando 06-flashcards-anverso-390px.png...');
    await page.screenshot({ path: path.join(outDir, '06-flashcards-anverso-390px.png'), fullPage: true });
    console.log('-> 06-flashcards-anverso-390px.png guardado');

    // Paso 5: Voltear la tarjeta
    console.log('10. Volteando la tarjeta...');
    const flipBtn = page.locator('button:has-text("voltear")');
    await flipBtn.click();
    await page.waitForTimeout(1000);

    // Captura 3: Reverso con botones SM-2 (07-flashcards-reverso-390px.png)
    console.log('11. Capturando 07-flashcards-reverso-390px.png...');
    await page.screenshot({ path: path.join(outDir, '07-flashcards-reverso-390px.png'), fullPage: true });
    console.log('-> 07-flashcards-reverso-390px.png guardado');

    // Paso 6: Calificar tarjetas hasta llegar a la pantalla de resumen
    console.log('12. Calificando tarjetas hasta completar la sesión...');
    let cardsReviewed = 0;
    while (cardsReviewed < 50) {
      const isDone = await page.$('text=Sesión de Repaso Completada');
      if (isDone) {
        console.log('¡Pantalla de resumen alcanzada!');
        break;
      }

      // Si hay un botón de calificación visible, calificar "Bien"
      const goodBtn = await page.$('button:has-text("Bien")');
      if (goodBtn) {
        await goodBtn.click();
        cardsReviewed++;
        await page.waitForTimeout(500);
        continue;
      }

      // Si está en el anverso, voltear
      const flipBtn = await page.$('button:has-text("voltear")');
      if (flipBtn) {
        await flipBtn.click();
        await page.waitForTimeout(400);
        continue;
      }

      await page.waitForTimeout(400);
    }

    // Esperar a que el resumen monte
    await page.waitForSelector('text=Sesión de Repaso Completada', { timeout: 15000 });
    await page.waitForTimeout(1000);

    // Captura 4: Resumen de sesión (08-flashcards-summary-390px.png)
    console.log('13. Capturando 08-flashcards-summary-390px.png...');
    await page.screenshot({ path: path.join(outDir, '08-flashcards-summary-390px.png'), fullPage: true });
    console.log('-> 08-flashcards-summary-390px.png guardado');

    // Copiar al directorio de artefactos
    console.log('14. Copiando a directorio de artefactos...');
    fs.copyFileSync(path.join(outDir, '05-flashcards-deck-selector-390px.png'), path.join(artifactDir, '05-flashcards-deck-selector-390px.png'));
    fs.copyFileSync(path.join(outDir, '06-flashcards-anverso-390px.png'), path.join(artifactDir, '06-flashcards-anverso-390px.png'));
    fs.copyFileSync(path.join(outDir, '07-flashcards-reverso-390px.png'), path.join(artifactDir, '07-flashcards-reverso-390px.png'));
    fs.copyFileSync(path.join(outDir, '08-flashcards-summary-390px.png'), path.join(artifactDir, '08-flashcards-summary-390px.png'));

    console.log('¡Todas las capturas de F6.2 se generaron y copiaron exitosamente!');
  } finally {
    await browser.close();
    server.httpServer.close();
  }
}

main().catch((err) => {
  console.error('Error en capturas F6.2:', err);
  process.exit(1);
});
