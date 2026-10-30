import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

export interface PromptFrontmatter {
  key: string;
  version: number;
  schema: string;
  model_env: string;
  temperature: number;
  tiers_source?: string;
}

export interface LoadedPrompt {
  frontmatter: PromptFrontmatter;
  template: string;
  render: (context?: Record<string, string>) => string;
}

/**
 * Localiza la raíz del monorepo buscando package.json con "oncotrainer-monorepo"
 */
export function getRepoRoot(): string {
  let current = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));
  while (current !== path.dirname(current)) {
    const pkgPath = path.join(current, 'package.json');
    if (fs.existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
        if (pkg.name === 'oncotrainer-monorepo') {
          return current;
        }
      } catch {
        // seguir buscando hacia arriba
      }
    }
    current = path.dirname(current);
  }
  return path.resolve(process.cwd());
}

/**
 * Carga el contenido de la definición de Tiers desde docs/TIERS.md
 */
export function loadTiersDefinition(sourcePath?: string): string {
  const root = getRepoRoot();
  const relPath = sourcePath || 'docs/TIERS.md';
  const fullPath = path.resolve(root, relPath);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Archivo de definición de Tiers no encontrado en: ${fullPath}`);
  }

  return fs.readFileSync(fullPath, 'utf8').trim();
}

/**
 * Detecta la versión más reciente disponible para una clave de prompt dada.
 */
export function getLatestPromptVersion(key: string): number {
  const root = getRepoRoot();
  const dir = path.resolve(root, 'pipeline/prompts');
  let ver = 1;
  while (fs.existsSync(path.join(dir, `${key}.v${ver + 1}.md`))) {
    ver++;
  }
  return ver;
}

/**
 * Carga una plantilla de prompt versionada y expone su método render().
 * Si no se especifica version, carga la versión más reciente existente.
 */
export function loadPrompt(key: string, version?: number): LoadedPrompt {
  const root = getRepoRoot();
  const actualVersion = version ?? getLatestPromptVersion(key);
  const promptPath = path.resolve(root, `pipeline/prompts/${key}.v${actualVersion}.md`);

  if (!fs.existsSync(promptPath)) {
    throw new Error(`Plantilla de prompt no encontrada: ${promptPath}`);
  }

  const content = fs.readFileSync(promptPath, 'utf8');
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);

  if (!match) {
    throw new Error(`El archivo de prompt ${promptPath} no tiene un formato frontmatter YAML válido`);
  }

  const frontmatter = yaml.load(match[1]) as PromptFrontmatter;
  const template = match[2];

  const render = (context: Record<string, string> = {}): string => {
    let rendered = template;

    // Resolver fuente de {{tabla_tiers}}
    const tablaTiers =
      context['{{tabla_tiers}}'] ??
      context.tabla_tiers ??
      (frontmatter.tiers_source
        ? loadTiersDefinition(frontmatter.tiers_source)
        : loadTiersDefinition());

    rendered = rendered.replace(/\{\{tabla_tiers\}\}/g, tablaTiers);

    // Inyectar el resto de marcadores contextuales si se proveen
    for (const [k, v] of Object.entries(context)) {
      if (k === '{{tabla_tiers}}' || k === 'tabla_tiers') continue;
      const marker = k.startsWith('{{') ? k : `{{${k}}}`;
      rendered = rendered.replaceAll(marker, v);
    }

    return rendered;
  };

  return {
    frontmatter,
    template,
    render
  };
}
