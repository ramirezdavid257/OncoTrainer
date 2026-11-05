import { describe, it, expect } from 'vitest';
import { generateTokensCss } from './build-tokens';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('build-tokens generator', () => {
  it('generates css with the mandatory header comment', () => {
    const css = generateTokensCss({});
    expect(css).toContain('/* Generado desde design/tokens.json — no editar */');
  });

  it('generates all expected CSS variables from real design/tokens.json', () => {
    const tokensPath = path.resolve(__dirname, '../design/tokens.json');
    const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf-8'));
    const css = generateTokensCss(tokens);

    // Verify colors
    expect(css).toContain('--brand: #1F4E79;');
    expect(css).toContain('--surface-white: #FFFFFF;');
    expect(css).toContain('--surface-subtle: #F5F7F9;');
    expect(css).toContain('--surface-border: #D9DEE3;');
    expect(css).toContain('--tier-1: #2E7D32;');
    expect(css).toContain('--tier-2: #B26A00;');
    expect(css).toContain('--tier-3: #B3261E;');
    expect(css).toContain('--accent-amber: #C98A00;');

    // Verify spacing
    expect(css).toContain('--space-1: 4px;');
    expect(css).toContain('--space-2: 8px;');
    expect(css).toContain('--space-4: 16px;');

    // Verify radius & shadow
    expect(css).toContain('--radius-micro: 2px;');
    expect(css).toContain('--radius-bubble: 16px;');
    expect(css).toContain('--shadow-modal: 0 4px 12px rgba(26, 31, 36, 0.08);');

    // Verify dark tokens
    expect(css).toContain('[data-theme="dark"] {');
    expect(css).toContain('--surface-white: #1E2030;');
    expect(css).toContain('--surface-subtle: #2A2C3B;');
    expect(css).toContain('--brand: #6B93F0;');
    expect(css).toContain('--tier-3: #F06A5E;');
    expect(css).toContain('@media (prefers-color-scheme: dark) {');

    // Verify font families
    expect(css).toContain('--font-sans: Inter, "IBM Plex Sans"');
    expect(css).toContain('--font-mono: "JetBrains Mono"');
    expect(css).toContain('--font-data: "IBM Plex Sans"');

    // Verify classes
    expect(css).toContain('.ot-type-h1 {');
    expect(css).toContain('.ot-type-body {');
    expect(css).toContain('.ot-type-data {');
    expect(css).toContain('font-variant-numeric: tabular-nums;');
  });

  it('reflects changes when a token value is updated', () => {
    const mockTokens = {
      color: {
        tokens: [
          { name: 'brand', value: '#123456' },
          { name: 'surface-white', value: '#FAFAFA' }
        ]
      }
    };
    const css = generateTokensCss(mockTokens);
    expect(css).toContain('--brand: #123456;');
    expect(css).toContain('--surface-white: #FAFAFA;');
    expect(css).not.toContain('--brand: #1F4E79;');
  });

  describe('WCAG AA contrast validation for light and dark themes', () => {
    function luminance(r: number, g: number, b: number): number {
      const a = [r, g, b].map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    }

    function hexToRgb(hex: string): [number, number, number] {
      hex = hex.replace('#', '').trim();
      if (hex.length === 8) hex = hex.slice(0, 6);
      return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
      ];
    }

    function calcContrast(hex1: string, hex2: string): number {
      const [r1, g1, b1] = hexToRgb(hex1);
      const [r2, g2, b2] = hexToRgb(hex2);
      const l1 = luminance(r1, g1, b1);
      const l2 = luminance(r2, g2, b2);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }

    it('verifies all text and semantic foreground tokens achieve at least 4.5:1 contrast against surface backgrounds', () => {
      const tokensPath = path.resolve(__dirname, '../design/tokens.json');
      const tokens = JSON.parse(fs.readFileSync(tokensPath, 'utf-8'));

      const lightMap: Record<string, string> = {};
      for (const t of tokens.color.tokens) lightMap[t.name] = t.value;

      const darkMap: Record<string, string> = {};
      for (const t of tokens.color.darkTokens) darkMap[t.name] = t.value;

      // Pares semánticos de texto/fondo para Tema Claro
      const lightChecks = [
        { fg: 'ink-primary', bg: 'surface-white' },
        { fg: 'ink-primary', bg: 'surface-subtle' },
        { fg: 'ink-primary', bg: 'surface-card-subtle' },
        { fg: 'ink-secondary', bg: 'surface-white' },
        { fg: 'ink-secondary', bg: 'surface-subtle' },
        { fg: 'ink-secondary', bg: 'surface-card-subtle' },
        { fg: 'brand', bg: 'surface-white' },
        { fg: 'brand', bg: 'surface-subtle' },
        { fg: 'tier-1', bg: 'surface-white' },
        { fg: 'tier-3', bg: 'surface-white' }
      ];

      for (const c of lightChecks) {
        const fgHex = lightMap[c.fg];
        const bgHex = lightMap[c.bg];
        expect(fgHex, `Missing light token ${c.fg}`).toBeDefined();
        expect(bgHex, `Missing light token ${c.bg}`).toBeDefined();
        const ratio = calcContrast(fgHex, bgHex);
        expect(
          ratio,
          `Light theme contrast failed for ${c.fg} (${fgHex}) on ${c.bg} (${bgHex}): ratio ${ratio.toFixed(2)} < 4.5:1`
        ).toBeGreaterThanOrEqual(4.5);
      }

      // Pares semánticos de texto/fondo para Tema Oscuro
      const darkChecks = [
        { fg: 'ink-primary', bg: 'surface-white' },
        { fg: 'ink-primary', bg: 'surface-subtle' },
        { fg: 'ink-primary', bg: 'surface-card-subtle' },
        { fg: 'ink-secondary', bg: 'surface-white' },
        { fg: 'ink-secondary', bg: 'surface-subtle' },
        { fg: 'ink-secondary', bg: 'surface-card-subtle' },
        { fg: 'brand', bg: 'surface-white' },
        { fg: 'brand', bg: 'surface-subtle' },
        { fg: 'tier-1', bg: 'surface-white' },
        { fg: 'tier-1', bg: 'surface-subtle' },
        { fg: 'tier-2', bg: 'surface-white' },
        { fg: 'tier-2', bg: 'surface-subtle' },
        { fg: 'tier-3', bg: 'surface-white' },
        { fg: 'tier-3', bg: 'surface-subtle' }
      ];

      for (const c of darkChecks) {
        const fgHex = darkMap[c.fg];
        const bgHex = darkMap[c.bg];
        expect(fgHex, `Missing dark token ${c.fg}`).toBeDefined();
        expect(bgHex, `Missing dark token ${c.bg}`).toBeDefined();
        const ratio = calcContrast(fgHex, bgHex);
        expect(
          ratio,
          `Dark theme contrast failed for ${c.fg} (${fgHex}) on ${c.bg} (${bgHex}): ratio ${ratio.toFixed(2)} < 4.5:1`
        ).toBeGreaterThanOrEqual(4.5);
      }
    });
  });
});
