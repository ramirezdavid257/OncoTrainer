import { chromium } from 'playwright';
import path from 'path';

const outDir = path.resolve('docs/handoff/screenshots');

async function run() {
  console.log('Launching browser (msedge/chrome)...');
  let browser;
  try {
    browser = await chromium.launch({ channel: 'msedge' });
  } catch {
    try {
      browser = await chromium.launch({ channel: 'chrome' });
    } catch {
      browser = await chromium.launch();
    }
  }

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2
  });

  const page = await context.newPage();

  // 1. Bienvenida
  console.log('Capturing Bienvenida...');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForSelector('text=OncoTrainer');
  await page.screenshot({ path: path.join(outDir, 'f2-01-bienvenida.png'), fullPage: true });

  // 2. Onboarding Paso 1
  console.log('Capturing Onboarding Paso 1...');
  await page.evaluate(() => {
    sessionStorage.setItem('ot_dev_auth', JSON.stringify({
      user: { id: 'dev-user', email: 'residente@oncotrainer.org' },
      profile: { id: 'dev-user', role: 'resident', onboarding_done: false, default_tier: 2 }
    }));
  });
  await page.goto('http://localhost:3000/onboarding', { waitUntil: 'networkidle' });
  await page.waitForSelector('text=1. Rol y Formación Médica');
  await page.screenshot({ path: path.join(outDir, 'f2-02-onboarding-paso1.png'), fullPage: true });

  // 3. Onboarding Paso 2
  console.log('Capturing Onboarding Paso 2...');
  await page.fill('#inst-input', 'Hospital Universitario de Caracas');
  await page.click('button:has-text("Continuar")');
  await page.waitForSelector('text=2. Bloques de Interés');
  await page.screenshot({ path: path.join(outDir, 'f2-03-onboarding-paso2.png'), fullPage: true });

  // 4. Onboarding Paso 3
  console.log('Capturing Onboarding Paso 3...');
  await page.click('button:has-text("Continuar")');
  await page.waitForSelector('text=3. Recursos del Hospital');
  await page.screenshot({ path: path.join(outDir, 'f2-04-onboarding-paso3.png'), fullPage: true });

  // 5. Onboarding Paso 4
  console.log('Capturing Onboarding Paso 4...');
  await page.click('button:has-text("Continuar")');
  await page.waitForSelector('text=4. Diagnóstico Inicial');
  await page.waitForSelector('text=Disponible cuando haya casos publicados');
  await page.screenshot({ path: path.join(outDir, 'f2-05-onboarding-paso4.png'), fullPage: true });

  // Authenticated user with completed onboarding
  const residentAuth = {
    user: { id: 'dev-user', email: 'residente@oncotrainer.org' },
    profile: {
      id: 'dev-user',
      role: 'resident',
      full_name: 'Dr. David Ramírez',
      display_name: 'Dr. David Ramírez',
      specialty: 'Oncología médica',
      institution: 'Hospital Universitario de Caracas',
      country: 'Venezuela',
      residency_year: 3,
      default_tier: 2,
      onboarding_done: true
    }
  };

  // 6. Tab Inicio
  console.log('Capturing Tab Inicio...');
  await page.evaluate((auth) => {
    sessionStorage.setItem('ot_dev_auth', JSON.stringify(auth));
  }, residentAuth);
  await page.goto('http://localhost:3000/inicio', { waitUntil: 'networkidle' });
  await page.waitForSelector('text=Tu panel clínico está listo');
  await page.screenshot({ path: path.join(outDir, 'f2-06-tab-inicio.png'), fullPage: true });

  // 7. Tab Aprender
  console.log('Capturing Tab Aprender...');
  await page.click('button:has-text("Aprender")');
  await page.waitForSelector('text=Ruta clínica en preparación');
  await page.screenshot({ path: path.join(outDir, 'f2-07-tab-aprender.png'), fullPage: true });

  // 8. Tab Practicar
  console.log('Capturing Tab Practicar...');
  await page.click('button:has-text("Practicar")');
  await page.waitForSelector('text=Sin casos clínicos publicados');
  await page.screenshot({ path: path.join(outDir, 'f2-08-tab-practicar.png'), fullPage: true });

  // 9. Tab Farmacología
  console.log('Capturing Tab Farmacología...');
  await page.click('button:has-text("Fármacos")');
  await page.waitForSelector('text=Vademécum en construcción');
  await page.screenshot({ path: path.join(outDir, 'f2-09-tab-farmacologia.png'), fullPage: true });

  // 10. Tab Perfil
  console.log('Capturing Tab Perfil...');
  await page.click('button:has-text("Perfil")');
  await page.waitForSelector('text=Dr. David Ramírez');
  await page.screenshot({ path: path.join(outDir, 'f2-10-tab-perfil.png'), fullPage: true });

  // 11. Mesa de Revisión (/admin)
  console.log('Capturing Mesa de Revisión (/admin)...');
  const editorAuth = {
    ...residentAuth,
    profile: {
      ...residentAuth.profile,
      role: 'editor'
    }
  };
  await page.evaluate((auth) => {
    sessionStorage.setItem('ot_dev_auth', JSON.stringify(auth));
  }, editorAuth);
  await page.goto('http://localhost:3000/admin', { waitUntil: 'networkidle' });
  await page.waitForSelector('text=Mesa de Revisión Editorial');
  await page.waitForSelector('text=Cola de revisión vacía');
  await page.screenshot({ path: path.join(outDir, 'f2-11-admin-review.png'), fullPage: true });

  await browser.close();
  console.log('All 11 F2 screenshots captured successfully at 390px viewport!');
}

run().catch((err) => {
  console.error('Error capturing screenshots:', err);
  process.exit(1);
});
