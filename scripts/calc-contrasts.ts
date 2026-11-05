function luminance(r: number, g: number, b: number): number {
  const a = [r, g, b].map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
}

function hexToRgb(hex: string): [number, number, number] {
  hex = hex.replace('#', '');
  return [
    parseInt(hex.substring(0, 2), 16),
    parseInt(hex.substring(2, 4), 16),
    parseInt(hex.substring(4, 6), 16)
  ];
}

function contrast(hex1: string, hex2: string): number {
  const rgb1 = hexToRgb(hex1);
  const rgb2 = hexToRgb(hex2);
  const lum1 = luminance(rgb1[0], rgb1[1], rgb1[2]);
  const lum2 = luminance(rgb2[0], rgb2[1], rgb2[2]);
  const brightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);
  return (brightest + 0.05) / (darkest + 0.05);
}

const bgCanvas = '#1E2030';
const bgSurface = '#2A2C3B';

console.log('--- BASE TEXT CONTRASTS ---');
console.log('Text Primary #D4D6E0 on Canvas #1E2030:', contrast('#D4D6E0', bgCanvas).toFixed(2));
console.log('Text Primary #D4D6E0 on Surface #2A2C3B:', contrast('#D4D6E0', bgSurface).toFixed(2));
console.log('Text Secondary #9A9DB0 on Canvas #1E2030:', contrast('#9A9DB0', bgCanvas).toFixed(2));
console.log('Text Secondary #9A9DB0 on Surface #2A2C3B:', contrast('#9A9DB0', bgSurface).toFixed(2));

// Test Accent candidates (e.g. #4B96D6, #5C9CE6, #64B5F6, etc.)
console.log('\n--- ACCENT CANDIDATES ---');
for (const acc of ['#1F4E79', '#4D88C7', '#5B9EE1', '#64B5F6', '#70A6E8']) {
  console.log(`Accent ${acc} on Canvas: ${contrast(acc, bgCanvas).toFixed(2)}, on Surface: ${contrast(acc, bgSurface).toFixed(2)}`);
}

// Test Correct (Verde) candidates
console.log('\n--- CORRECT (VERDE) CANDIDATES ---');
for (const green of ['#2E7D32', '#4CAF50', '#66BB6A', '#81C784', '#4EBA6F']) {
  console.log(`Green ${green} on Canvas: ${contrast(green, bgCanvas).toFixed(2)}, on Surface: ${contrast(green, bgSurface).toFixed(2)}`);
}

// Test Amber candidates
console.log('\n--- AMBER (TIER 2 / GAMIFICATION) CANDIDATES ---');
for (const amb of ['#FFA726', '#FFB74D', '#E5A024', '#F59E0B']) {
  console.log(`Amber ${amb} on Canvas: ${contrast(amb, bgCanvas).toFixed(2)}, on Surface: ${contrast(amb, bgSurface).toFixed(2)}`);
}

