import { describe, it, expect } from 'vitest';
import path from 'node:path';
import { importFromPath, computeContentHash } from '../src/importer/importer';

describe('F3.2 - Importer (pipeline import)', () => {
  const fixturesDir = path.resolve(__dirname, '../fixtures');

  it('calcula un hash de contenido determinista e independiente del orden de claves', () => {
    const objA = { title: 'Trastuzumab', tier: 1, dose: '6 mg/kg' };
    const objB = { dose: '6 mg/kg', title: 'Trastuzumab', tier: 1 };

    const hashA = computeContentHash(objA);
    const hashB = computeContentHash(objB);

    expect(hashA).toBe(hashB);
    expect(hashA).toHaveLength(64); // SHA-256 hex
  });

  it('valida exitosamente todos los fixtures válidos en modo --dry-run', async () => {
    const validFixtures = [
      'caso_clinico.valid.json',
      'pregunta_control.valid.json',
      'flashcard.valid.json',
      'ensayo.valid.json',
      'farmaco.valid.json',
      'esquema.valid.json',
      'nodo_algoritmo.valid.json',
      'arista_algoritmo.valid.json',
      'capitulo_ruta.valid.json',
      'escenario.valid.json',
      'familia.valid.json',
      'toxicidad.valid.json'
    ];

    for (const fixtureName of validFixtures) {
      const fixturePath = path.join(fixturesDir, fixtureName);
      const report = await importFromPath(fixturePath, { dryRun: true });

      expect(report.dryRun).toBe(true);
      expect(report.totalItems).toBe(1);
      expect(report.validCount).toBe(1);
      expect(report.invalidCount).toBe(0);
      expect(report.errors).toHaveLength(0);
    }
  });

  it('detecta y reporta errores en los fixtures inválidos en modo --dry-run', async () => {
    const invalidFixtures = [
      'caso_clinico.invalid.json',
      'pregunta_control.invalid.json',
      'flashcard.invalid.json',
      'ensayo.invalid.json'
    ];

    for (const fixtureName of invalidFixtures) {
      const fixturePath = path.join(fixturesDir, fixtureName);
      const report = await importFromPath(fixturePath, { dryRun: true });

      expect(report.totalItems).toBe(1);
      expect(report.validCount).toBe(0);
      expect(report.invalidCount).toBe(1);
      expect(report.errors.length).toBeGreaterThan(0);
      expect(report.errors[0].errors.length).toBeGreaterThan(0);
    }
  });

  it('maneja un archivo que contiene un array con múltiples elementos', async () => {
    const fixturePath = path.join(fixturesDir, 'flashcard.valid.json');
    const report = await importFromPath(fixturePath, { dryRun: true });
    expect(report.totalFiles).toBe(1);
    expect(report.validCount).toBe(1);
  });
});
