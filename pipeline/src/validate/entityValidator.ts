import path from 'node:path';
import fs from 'node:fs';
import { getRepoRoot } from '../prompts/promptLoader';
import { validateAgainstSchema, ValidationResult } from './schemaValidator';
import { validateQuestion, QuestionData } from './questionValidator';

export function getAvailableEntityTypes(): string[] {
  return [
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
}

export function detectEntityType(
  data: Record<string, unknown>,
  filenameHint?: string
): string | null {
  // 1. $schema explícito en el JSON
  if (data.$schema && typeof data.$schema === 'string') {
    const match = data.$schema.match(/schemas\/([a-z_]+)\.schema\.json/);
    if (match) return match[1];
  }

  // 2. Si el nombre de archivo coincide exactamente con un tipo conocido
  if (filenameHint) {
    const base = path.basename(filenameHint);
    for (const t of getAvailableEntityTypes()) {
      if (base.startsWith(t + '.') || base.startsWith(t + '_') || base === t) {
        return t;
      }
    }
  }

  // 3. Deducción por campos estructurales distintivos
  if (data.front && data.back) return 'flashcard';
  if (data.vignette && data.options) return 'caso_clinico';
  if (data.stem && data.options) return 'pregunta_control';
  if (data.acronym && (data.primary_endpoint || data.phase)) return 'ensayo';
  if (data.generic_name && (data.mechanism_of_action || data.administration_route)) return 'farmaco';
  if (data.cycle_length_days || data.cycle_days || (data.drugs && data.emetogenic_risk)) return 'esquema';
  if (data.category && (data.grades || data.severity)) return 'toxicidad';
  if ((data.node_type && data.label) || (data.kind && data.title && data.evidence_level)) return 'nodo_algoritmo';
  if ((data.from_node_id && data.to_node_id) || (data.from_node_title && data.to_node_title)) return 'arista_algoritmo';
  if (data.reading_minutes && data.narrative) return 'capitulo_ruta';
  if (data.tnm_stage && data.biomarkers) return 'escenario';
  if (data.name && data.description && data.slug && data.mechanism) return 'familia';

  if (
    data.entity_type &&
    typeof data.entity_type === 'string' &&
    getAvailableEntityTypes().includes(data.entity_type)
  ) {
    return data.entity_type;
  }

  return null;
}

export function validateEntity(type: string, data: unknown): ValidationResult {
  const root = getRepoRoot();
  const schemaPath = path.resolve(root, `pipeline/schemas/${type}.schema.json`);

  if (!fs.existsSync(schemaPath)) {
    return {
      valid: false,
      errors: [`No se encontró el esquema para el tipo '${type}': ${schemaPath}`]
    };
  }

  const schemaResult = validateAgainstSchema(schemaPath, data);
  const errors = [...schemaResult.errors];

  // Si es caso clínico o pregunta de control, aplicar reglas clínicas adicionales
  if (type === 'caso_clinico' || type === 'pregunta_control') {
    const qResult = validateQuestion(data as QuestionData);
    if (!qResult.valid) {
      errors.push(...qResult.errors.map((e) => `[regla_clínica] ${e}`));
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
