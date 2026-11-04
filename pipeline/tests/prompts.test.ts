import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { loadPrompt, loadTiersDefinition, getRepoRoot } from '../src/prompts/promptLoader';

const ENTITY_TYPES = [
  'escenario',
  'ensayo',
  'farmaco',
  'familia',
  'esquema',
  'toxicidad',
  'nodo_algoritmo',
  'arista_algoritmo',
  'capitulo_ruta',
  'caso_clinico',
  'pregunta_control',
  'flashcard'
];

const REQUIRED_CONTEXT_MARKERS = [
  '{{fuentes_autorizadas}}',
  '{{tabla_tiers}}',
  '{{entidades_publicadas}}',
  '{{guia_estilo}}'
];

interface PromptFrontmatter {
  key: string;
  version: number;
  schema: string;
  model_env: string;
  temperature: number;
  tiers_source?: string;
}

function parsePromptFile(filePath: string): { frontmatter: PromptFrontmatter; body: string } {
  const content = fs.readFileSync(filePath, 'utf8');
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);

  if (!match) {
    throw new Error(`El archivo de prompt ${filePath} no tiene un formato frontmatter YAML válido`);
  }

  const rawYaml = match[1];
  const body = match[2];
  const frontmatter = yaml.load(rawYaml) as PromptFrontmatter;

  return { frontmatter, body };
}

describe('F3.1 - Plantillas de Prompt Versionadas (pipeline/prompts/*.v1.md)', () => {
  ENTITY_TYPES.forEach((tipo) => {
    describe(`Plantilla: ${tipo}.v1.md`, () => {
      const promptPath = path.resolve(__dirname, `../prompts/${tipo}.v1.md`);

      it(`archivo ${tipo}.v1.md existe`, () => {
        expect(fs.existsSync(promptPath)).toBe(true);
      });

      it(`tiene frontmatter YAML válido con metadatos correctos`, () => {
        const { frontmatter } = parsePromptFile(promptPath);
        expect(frontmatter.key).toBe(tipo);
        expect(frontmatter.version).toBe(1);
        expect(frontmatter.schema).toBe(`schemas/${tipo}.schema.json`);
        expect(frontmatter.model_env).toBe('LLM_MODEL');
        expect(typeof frontmatter.temperature).toBe('number');
        expect(frontmatter.temperature).toBeGreaterThanOrEqual(0);
        expect(frontmatter.temperature).toBeLessThanOrEqual(1);

        // Verificar que el esquema referenciado realmente existe en el disco
        const referencedSchema = path.resolve(__dirname, `../${frontmatter.schema}`);
        expect(fs.existsSync(referencedSchema)).toBe(true);
      });

      it(`contiene los 4 marcadores obligatorios de contexto clínico`, () => {
        const { body } = parsePromptFile(promptPath);
        REQUIRED_CONTEXT_MARKERS.forEach((marker) => {
          expect(body).toContain(marker);
        });
      });
    });
  });

  describe('Adenda 4 · Conexión de docs/TIERS.md a plantillas caso_clinico y pregunta_control', () => {
    it('docs/TIERS.md existe en la raíz del repositorio y contiene las definiciones aprobadas', () => {
      const root = getRepoRoot();
      const tiersFile = path.resolve(root, 'docs/TIERS.md');
      expect(fs.existsSync(tiersFile)).toBe(true);

      const content = loadTiersDefinition();
      expect(content).toContain('# Definición de Tiers · OncoTrainer');
      expect(content).toContain('Recursos limitados');
      expect(content).toContain('Recursos limitados con pago parcial');
      expect(content).toContain('Acceso completo');
      expect(content).toContain('Mama (piloto)');
      expect(content).toContain('Pertuzumab');
      expect(content).toContain('Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)');
      expect(content).toContain('Reglas para el generador');
    });

    it('caso_clinico.v1.md declara tiers_source: docs/TIERS.md y carga su contenido al renderizar', () => {
      const loaded = loadPrompt('caso_clinico');
      expect(loaded.frontmatter.tiers_source).toBe('docs/TIERS.md');

      const rendered = loaded.render();
      expect(rendered).not.toContain('{{tabla_tiers}}');
      expect(rendered).toContain('# Definición de Tiers · OncoTrainer');
      expect(rendered).toContain('Quimioterapia convencional, hormonoterapia y trastuzumab');
      expect(rendered).toContain('Anticuerpos conjugados (T-DM1, T-DXd, sacituzumab)');
    });

    it('pregunta_control.v1.md declara tiers_source: docs/TIERS.md y carga su contenido al renderizar', () => {
      const loaded = loadPrompt('pregunta_control');
      expect(loaded.frontmatter.tiers_source).toBe('docs/TIERS.md');

      const rendered = loaded.render();
      expect(rendered).not.toContain('{{tabla_tiers}}');
      expect(rendered).toContain('# Definición de Tiers · OncoTrainer');
      expect(rendered).toContain('Quimioterapia convencional, hormonoterapia y trastuzumab');
      expect(rendered).toContain('Inhibidores de CDK4/6');
    });
  });
});
