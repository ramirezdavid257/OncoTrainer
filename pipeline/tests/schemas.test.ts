import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { validateAgainstSchema } from '../src/validate/schemaValidator';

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

describe('F3.1 - Validación de Esquemas JSON (JSON Schema 2020-12)', () => {
  ENTITY_TYPES.forEach((tipo) => {
    describe(`Esquema: ${tipo}`, () => {
      const schemaPath = path.resolve(__dirname, `../schemas/${tipo}.schema.json`);
      const validFixturePath = path.resolve(__dirname, `../fixtures/${tipo}.valid.json`);
      const invalidFixturePath = path.resolve(__dirname, `../fixtures/${tipo}.invalid.json`);

      it(`archivo de esquema ${tipo}.schema.json existe y es JSON válido`, () => {
        expect(fs.existsSync(schemaPath)).toBe(true);
        const content = fs.readFileSync(schemaPath, 'utf8');
        expect(() => JSON.parse(content)).not.toThrow();
      });

      it(`acepta el fixture válido (${tipo}.valid.json)`, () => {
        expect(fs.existsSync(validFixturePath)).toBe(true);
        const validData = JSON.parse(fs.readFileSync(validFixturePath, 'utf8'));
        const result = validateAgainstSchema(schemaPath, validData);
        expect(result.errors).toEqual([]);
        expect(result.valid).toBe(true);
      });

      it(`rechaza el fixture inválido (${tipo}.invalid.json)`, () => {
        expect(fs.existsSync(invalidFixturePath)).toBe(true);
        const invalidData = JSON.parse(fs.readFileSync(invalidFixturePath, 'utf8'));
        const result = validateAgainstSchema(schemaPath, invalidData);
        expect(result.valid).toBe(false);
        expect(result.errors.length).toBeGreaterThan(0);
      });
    });
  });
});
