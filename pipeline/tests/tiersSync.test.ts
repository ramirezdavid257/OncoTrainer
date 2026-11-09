import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { parseTiersMarkdown } from '../../scripts/build-tiers';

describe('F3.3 - Sincronización TIERS.md <-> tiers.json', () => {
  it('pipeline/data/tiers.json debe estar estrictamente sincronizado con docs/TIERS.md', () => {
    const root = path.resolve(__dirname, '../..');
    const tiersMdPath = path.resolve(root, 'docs/TIERS.md');
    const tiersJsonPath = path.resolve(root, 'pipeline/data/tiers.json');

    expect(fs.existsSync(tiersMdPath), 'docs/TIERS.md debe existir').toBe(true);
    expect(fs.existsSync(tiersJsonPath), 'pipeline/data/tiers.json debe existir').toBe(true);

    const mdContent = fs.readFileSync(tiersMdPath, 'utf8');
    const parsedFromMd = parseTiersMarkdown(mdContent);
    const existingJson = JSON.parse(fs.readFileSync(tiersJsonPath, 'utf8'));

    // Comparar cantidad de recursos
    expect(existingJson.resources.length).toBe(parsedFromMd.resources.length);

    // Comparar cada recurso
    for (let i = 0; i < parsedFromMd.resources.length; i++) {
      const fromMd = parsedFromMd.resources[i];
      const fromJson = existingJson.resources[i];

      expect(fromJson.name).toBe(fromMd.name);
      expect(fromJson.block).toBe(fromMd.block);
      expect(fromJson.tier1).toBe(fromMd.tier1);
      expect(fromJson.tier2).toBe(fromMd.tier2);
      expect(fromJson.tier3).toBe(fromMd.tier3);
    }
  });

  it('clasifica pertuzumab y ADCs como No para Tier 3 y No para Tier 2', () => {
    const root = path.resolve(__dirname, '../..');
    const tiersJsonPath = path.resolve(root, 'pipeline/data/tiers.json');
    const json = JSON.parse(fs.readFileSync(tiersJsonPath, 'utf8'));

    const pertuzumab = json.resources.find((r: { name: string }) => r.name.toLowerCase().includes('pertuzumab'));
    expect(pertuzumab).toBeDefined();
    expect(pertuzumab.tier1).toBe(true);
    expect(pertuzumab.tier2).toBe(false);
    expect(pertuzumab.tier3).toBe(false);

    const adc = json.resources.find((r: { name: string }) => r.name.toLowerCase().includes('conjugados'));
    expect(adc).toBeDefined();
    expect(adc.tier1).toBe(true);
    expect(adc.tier2).toBe(false);
    expect(adc.tier3).toBe(false);
  });

  it('en el modelo de dos entornos (2026-11-06), todos los recursos tienen tier2 = false y los de pago parcial previo son solo tier 1', () => {
    const root = path.resolve(__dirname, '../..');
    const tiersJsonPath = path.resolve(root, 'pipeline/data/tiers.json');
    const json = JSON.parse(fs.readFileSync(tiersJsonPath, 'utf8'));

    // Todos los recursos deben tener tier2 en false (retirado)
    for (const r of json.resources) {
      expect(r.tier2).toBe(false);
      expect(r.tier1).toBe(true); // Todo recurso aprobado está disponible en recursos óptimos
    }

    // Fármacos que antes eran de pago parcial (lapatinib, nab-paclitaxel, doxorrubicina liposomal) ahora son solo tier 1
    const lapatinib = json.resources.find((r: { name: string }) => r.name.toLowerCase().includes('lapatinib'));
    expect(lapatinib).toBeDefined();
    expect(lapatinib.tier1).toBe(true);
    expect(lapatinib.tier2).toBe(false);
    expect(lapatinib.tier3).toBe(false);

    const nabPaclitaxel = json.resources.find((r: { name: string }) => r.name.toLowerCase().includes('nab-paclitaxel'));
    expect(nabPaclitaxel).toBeDefined();
    expect(nabPaclitaxel.tier1).toBe(true);
    expect(nabPaclitaxel.tier2).toBe(false);
    expect(nabPaclitaxel.tier3).toBe(false);

    // Fármacos disponibles en recursos limitados (tier 3)
    const gemcitabina = json.resources.find((r: { name: string }) => r.name.toLowerCase().includes('gemcitabina'));
    expect(gemcitabina).toBeDefined();
    expect(gemcitabina.tier3).toBe(true);
    expect(gemcitabina.tier1).toBe(true);
  });
});
