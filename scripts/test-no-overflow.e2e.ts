import { chromium } from 'playwright';

async function run() {
  console.log('=== PRUEBA E2E A1: Verificación de no desborde horizontal a 390 px ===');
  
  const browser = await chromium.launch({
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    headless: true
  });

  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true
    });
    const page = await context.newPage();

    // 1. Acceder y autenticar si hace falta
    console.log('Navegando a OncoTrainer...');
    await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

    try {
      const emailInput = await page.$('#test-email-input');
      if (emailInput) {
        await page.fill('#test-email-input', 'resident@test');
        await page.fill('#test-password-input', 'test1234');
        await page.click('button[type="submit"]');
        await page.waitForTimeout(2000);
      }
    } catch {
      // Continuar si ya está autenticado
    }

    // 2. Navegar a /practicar a 390 px
    console.log('Navegando a /practicar a 390 px de ancho...');
    await page.goto('http://localhost:3000/practicar', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1500);

    // 3. Evaluar desborde en vista Mama (subtipos)
    const checkOverflow = async (viewName: string) => {
      const overflow = await page.evaluate(() => {
        const docWidth = document.documentElement.scrollWidth;
        const bodyWidth = document.body.scrollWidth;
        const winWidth = window.innerWidth;
        const hasOverflow = docWidth > winWidth || bodyWidth > winWidth;

        // Comprobar elementos individuales
        const badElements: string[] = [];
        document.querySelectorAll('*').forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.right > winWidth + 1) {
            badElements.push(
              `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${el.className ? '.' + String(el.className).split(' ')[0] : ''} (right: ${rect.right.toFixed(1)}px > ${winWidth}px)`
            );
          }
        });

        return {
          hasOverflow,
          docWidth,
          bodyWidth,
          winWidth,
          badElements: badElements.slice(0, 5)
        };
      });

      console.log(`[${viewName}] scrollWidth: ${overflow.docWidth}px, innerWidth: ${overflow.winWidth}px`);
      if (overflow.hasOverflow) {
        throw new Error(
          `[FALLO E2E A1] Desborde horizontal detectado en ${viewName} a 390 px! ` +
          `scrollWidth (${overflow.docWidth}px) > innerWidth (${overflow.winWidth}px). ` +
          `Elementos que desbordan: ${overflow.badElements.join(', ')}`
        );
      }
    };

    await checkOverflow('Vista Mama (Subtipos y Fases)');

    // 4. Si hay selector de bloque, cambiar a bloque distinto de Mama para probar los <select>
    const blockSelect = await page.$('#block-switch');
    if (blockSelect) {
      console.log('Probando cambio a bloque no-Mama para verificar <select>...');
      const options = await page.$$eval('#block-switch option', (opts) => opts.map(o => (o as HTMLOptionElement).value));
      const nonMamaOption = options.find((v) => v !== 'all' && v !== 'blk-1');
      if (nonMamaOption) {
        await page.selectOption('#block-switch', nonMamaOption);
        await page.waitForTimeout(1000);
        await checkOverflow('Vista bloque no-Mama con dropdowns <select>');
      }
    }

    console.log('✅ PRUEBA E2E A1 PASADA: document.documentElement.scrollWidth <= window.innerWidth a 390 px.');
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
