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
    expect(css).toContain('--brand: #5B9EE1;');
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
});
