import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ColorToken {
  name: string;
  value: string;
  usage?: string;
}

interface StyleToken {
  name: string;
  family?: string;
  fontSize: string;
  lineHeight: number;
  fontWeight: number;
  letterSpacing?: string;
  sample?: string;
  usage?: string;
}

interface TypeGroup {
  name: string;
  family: string;
  styles: StyleToken[];
}

interface SpacingToken {
  name: string;
  value: string;
  usage?: string;
}

interface RadiusToken {
  name: string;
  value: string;
  usage?: string;
}

interface ShadowToken {
  name: string;
  value: string;
  usage?: string;
}

interface TokensData {
  color?: {
    tokens: ColorToken[];
    darkTokens?: ColorToken[];
  };
  type?: {
    families: { sans: string; data: string; mono: string };
    groups: TypeGroup[];
  };
  spacing?: { tokens: SpacingToken[] };
  radius?: { tokens: RadiusToken[] };
  shadow?: { tokens: ShadowToken[] };
}

export function generateTokensCss(tokens: TokensData): string {
  const lines: string[] = [];

  // Header comment required by project rules
  lines.push('/* Generado desde design/tokens.json — no editar */');
  lines.push('');
  lines.push(':root {');

  // 1. Color tokens (tema claro por defecto)
  lines.push('  /* Colores */');
  if (tokens.color?.tokens) {
    for (const token of tokens.color.tokens) {
      lines.push(`  --${token.name}: ${token.value};`);
    }
  }

  // 2. Typography families
  lines.push('');
  lines.push('  /* Familias tipográficas */');
  if (tokens.type?.families) {
    lines.push(`  --font-sans: ${tokens.type.families.sans};`);
    lines.push(`  --font-data: ${tokens.type.families.data};`);
    lines.push(`  --font-mono: ${tokens.type.families.mono};`);
  }

  // 3. Spacing tokens
  lines.push('');
  lines.push('  /* Espaciado */');
  if (tokens.spacing?.tokens) {
    for (const token of tokens.spacing.tokens) {
      lines.push(`  --${token.name}: ${token.value};`);
    }
  }

  // 4. Radius tokens
  lines.push('');
  lines.push('  /* Radios */');
  if (tokens.radius?.tokens) {
    for (const token of tokens.radius.tokens) {
      lines.push(`  --${token.name}: ${token.value};`);
    }
  }

  // 5. Shadow tokens
  lines.push('');
  lines.push('  /* Sombras */');
  if (tokens.shadow?.tokens) {
    for (const token of tokens.shadow.tokens) {
      lines.push(`  --${token.name}: ${token.value};`);
    }
  }

  lines.push('}');
  lines.push('');

  // Tema oscuro: activación explícita [data-theme="dark"] y preferencia de sistema
  if (tokens.color?.darkTokens && tokens.color.darkTokens.length > 0) {
    lines.push('/* Tema azul oscuro — activación explícita */');
    lines.push('[data-theme="dark"] {');
    for (const token of tokens.color.darkTokens) {
      lines.push(`  --${token.name}: ${token.value};`);
    }
    lines.push('}');
    lines.push('');

    lines.push('/* Tema azul oscuro — preferencia del sistema */');
    lines.push('@media (prefers-color-scheme: dark) {');
    lines.push('  :root:not([data-theme="light"]) {');
    for (const token of tokens.color.darkTokens) {
      lines.push(`    --${token.name}: ${token.value};`);
    }
    lines.push('  }');
    lines.push('}');
    lines.push('');
  }

  // 6. Typography utility classes
  lines.push('/* Clases tipográficas utilitarias */');
  if (tokens.type?.groups) {
    for (const group of tokens.type.groups) {
      for (const style of group.styles) {
        const familyName = style.family || group.family;
        const fontVar = `var(--font-${familyName})`;
        lines.push(`.ot-type-${style.name} {`);
        lines.push(`  font-family: ${fontVar};`);
        lines.push(`  font-size: ${style.fontSize};`);
        lines.push(`  line-height: ${style.lineHeight};`);
        lines.push(`  font-weight: ${style.fontWeight};`);
        if (style.letterSpacing) {
          lines.push(`  letter-spacing: ${style.letterSpacing};`);
        }
        if (style.name === 'data') {
          lines.push('  font-variant-numeric: tabular-nums;');
          lines.push('  font-feature-settings: "tnum" 1;');
        }
        if (style.name === 'label' || style.name === 'micro') {
          lines.push('  text-transform: uppercase;');
        }
        lines.push('}');
        lines.push('');
      }
    }
  }

  // 7. Clinical utility classes
  lines.push('/* Utilidades clínicas estándar */');
  lines.push('.ot-tnum {');
  lines.push('  font-variant-numeric: tabular-nums;');
  lines.push('  font-feature-settings: "tnum" 1;');
  lines.push('}');
  lines.push('');
  lines.push('.ot-mono {');
  lines.push('  font-family: var(--font-mono);');
  lines.push('}');
  lines.push('');

  return lines.join('\n');
}

export function buildTokensFile(
  tokensPath = path.resolve(__dirname, '../design/tokens.json'),
  outputPath = path.resolve(__dirname, '../app/src/design-system/tokens.css')
) {
  const rawData = fs.readFileSync(tokensPath, 'utf-8');
  const tokens = JSON.parse(rawData) as TokensData;
  const css = generateTokensCss(tokens);

  const outDir = path.dirname(outputPath);
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  fs.writeFileSync(outputPath, css, 'utf-8');
  console.log(`[build-tokens] Generado: ${outputPath}`);
}

// Execute if run directly
if (process.argv[1] && process.argv[1].endsWith('build-tokens.ts')) {
  buildTokensFile();
}
