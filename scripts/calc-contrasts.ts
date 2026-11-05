import fs from 'node:fs';
import path from 'node:path';

export function luminance(r: number, g: number, b: number): number {
  const a = [r, g, b].map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

export function hexToRgb(hex: string): [number, number, number] {
  hex = hex.replace('#', '');
  if (hex.length === 3) {
    hex = hex.split('').map((c) => c + c).join('');
  }
  return [
    parseInt(hex.substring(0, 2), 16),
    parseInt(hex.substring(2, 4), 16),
    parseInt(hex.substring(4, 6), 16)
  ];
}

export function getContrast(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const lum1 = luminance(rgb1[0], rgb1[1], rgb1[2]);
  const lum2 = luminance(rgb2[0], rgb2[1], rgb2[2]);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

function run() {
  const tokensPath = path.resolve(__dirname, '../design/tokens.json');
  const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));

  const bgCanvas = tokens.darkTokens['color-bg-canvas'];
  const bgSurface = tokens.darkTokens['color-surface-card'];

  console.log(`Canvas oscuro: ${bgCanvas}, Superficie oscura: ${bgSurface}`);

  const candidates = [
    { name: 'Acento propuesto (#6B93F0)', hex: '#6B93F0' },
    { name: 'Incorrecto propuesto (#F06A5E)', hex: '#F06A5E' },
    { name: 'Acento actual (#4B7BE5)', hex: tokens.darkTokens['color-accent'] },
    { name: 'Incorrecto actual (#EA4335)', hex: tokens.darkTokens['feedback-incorrect'] },
    { name: 'Correcto actual (#34A853)', hex: tokens.darkTokens['feedback-correct'] },
    { name: 'Texto primario (#D4D6E0)', hex: tokens.darkTokens['text-primary'] },
    { name: 'Texto secundario (#9A9DB0)', hex: tokens.darkTokens['text-secondary'] }
  ];

  for (const c of candidates) {
    const onCanvas = getContrast(c.hex, bgCanvas);
    const onSurface = getContrast(c.hex, bgSurface);
    console.log(`${c.name} -> Canvas: ${onCanvas.toFixed(2)}:1 (>=4.5: ${onCanvas >= 4.5 ? 'PASS' : 'FAIL'}), Surface: ${onSurface.toFixed(2)}:1 (>=4.5: ${onSurface >= 4.5 ? 'PASS' : 'FAIL'})`);
  }
}

if (process.argv[1]?.endsWith('calc-contrasts.ts')) {
  run();
}
