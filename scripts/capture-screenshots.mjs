import { chromium } from 'playwright';
import path from 'path';

const outDir = path.resolve('docs/handoff/screenshots');

async function capture() {
  console.log('Launching browser (msedge/chrome)...');
  let browser;
  try {
    browser = await chromium.launch({ channel: 'msedge' });
  } catch (e) {
    try {
      browser = await chromium.launch({ channel: 'chrome' });
    } catch (e2) {
      browser = await chromium.launch();
    }
  }

  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2
  });

  const page = await context.newPage();
  console.log('Navigating to http://localhost:3000/dev/kit ...');
  await page.goto('http://localhost:3000/dev/kit', { waitUntil: 'networkidle' });

  // Full page screenshot
  console.log('Capturing full page...');
  await page.screenshot({
    path: path.join(outDir, '00-dev-kit-full-390px.png'),
    fullPage: true
  });

  // Section 1
  console.log('Capturing section 1...');
  const sec1 = await page.$('#section-tokens');
  if (sec1) {
    await sec1.screenshot({ path: path.join(outDir, '01-tokens-typography-390px.png') });
  }

  // Section 2
  console.log('Capturing section 2...');
  const sec2 = await page.$('#section-buttons');
  if (sec2) {
    await sec2.screenshot({ path: path.join(outDir, '02-buttons-390px.png') });
  }

  // Section 3 & 4
  console.log('Capturing sections 3 & 4...');
  const sec3 = await page.$('#section-badges');
  if (sec3) {
    await sec3.screenshot({ path: path.join(outDir, '03-badges-390px.png') });
  }

  const sec4 = await page.$('#section-drugs');
  if (sec4) {
    await sec4.screenshot({ path: path.join(outDir, '04-drug-chips-390px.png') });
  }

  // Section 5
  console.log('Capturing section 5...');
  const sec5 = await page.$('#section-trial');
  if (sec5) {
    await sec5.screenshot({ path: path.join(outDir, '05-trial-card-390px.png') });
  }

  // Section 6
  console.log('Capturing section 6...');
  const sec6 = await page.$('#section-questions');
  if (sec6) {
    await sec6.screenshot({ path: path.join(outDir, '06-answer-options-390px.png') });
  }

  // Section 7
  console.log('Capturing section 7...');
  const sec7 = await page.$('#section-feedback');
  if (sec7) {
    await sec7.screenshot({ path: path.join(outDir, '07-feedback-panel-390px.png') });
  }

  // Section 8
  console.log('Capturing section 8...');
  const sec8 = await page.$('#section-flashcard');
  if (sec8) {
    await sec8.screenshot({ path: path.join(outDir, '08-flashcard-390px.png') });
  }

  // Section 9
  console.log('Capturing section 9...');
  const sec9 = await page.$('#section-algorithm');
  if (sec9) {
    await sec9.screenshot({ path: path.join(outDir, '09-algorithm-390px.png') });
  }

  // Section 10
  console.log('Capturing section 10...');
  const sec10 = await page.$('#section-gamification');
  if (sec10) {
    await sec10.screenshot({ path: path.join(outDir, '10-gamification-390px.png') });
  }

  // Section 11
  console.log('Capturing section 11...');
  const sec11 = await page.$('#section-tabbar');
  if (sec11) {
    await sec11.screenshot({ path: path.join(outDir, '11-tabbar-390px.png') });
  }

  // Section 12
  console.log('Capturing section 12...');
  const sec12 = await page.$('#section-inputs');
  if (sec12) {
    await sec12.screenshot({ path: path.join(outDir, '12-inputs-controls-390px.png') });
  }

  // Section 13
  console.log('Capturing section 13...');
  const sec13 = await page.$('#section-feedback-states');
  if (sec13) {
    await sec13.screenshot({ path: path.join(outDir, '13-empty-toast-390px.png') });
  }

  // Section 14
  console.log('Capturing section 14...');
  const sec14 = await page.$('#section-composition');
  if (sec14) {
    await sec14.screenshot({ path: path.join(outDir, '14-composition-390px.png') });
  }

  // Open Sheet modal and capture
  console.log('Opening Sheet modal and capturing...');
  const openSheetBtn = await page.getByRole('button', { name: /abrir ficha de trastuzumab en sheet/i });
  if (openSheetBtn) {
    await openSheetBtn.click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(outDir, '15-sheet-modal-390px.png') });
  }

  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch((err) => {
  console.error('Error capturing screenshots:', err);
  process.exit(1);
});
