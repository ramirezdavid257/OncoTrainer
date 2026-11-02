import { describe, it, expect } from 'vitest';
import {
  classifyMolecularSubtypes,
  extractBiomarkers,
  BiomarkerProfile
} from '../src/utils/molecularSubtype';

describe('Clasificación determinista por Subtipo Molecular de Mama (Dr. Ramírez)', () => {
  describe('1. HER2 positivo', () => {
    it('HER2+ y RE ≥ 1 % -> luminal_b_her2pos', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'positive',
        re_pct: 80,
        rp_pct: 30
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2pos']);
      expect(result.canClassify).toBe(true);
    });

    it('HER2+ y RE < 1 % -> her2_enriquecido', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'positive',
        re_pct: 0,
        rp_pct: 0
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['her2_enriquecido']);
      expect(result.canClassify).toBe(true);
    });

    it('HER2+ sin RE especificado (ej. toxicidad cardíaca general o duración) -> ambos subtipos HER2+', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'positive',
        re_pct: null
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2pos', 'her2_enriquecido']);
      expect(result.warnings.some((w) => w.includes('sin RE especificado'))).toBe(true);
    });
  });

  describe('2. HER2 negativo', () => {
    it('HER2− y RE ≥ 1 % con Ki-67 < 20 % y RP ≥ 20 % -> luminal_a', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'negative',
        re_pct: 90,
        rp_pct: 70,
        ki67_pct: 10
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_a']);
      expect(result.canClassify).toBe(true);
    });

    it('HER2− y RE ≥ 1 % con Ki-67 ≥ 20 % -> luminal_b_her2neg', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'negative',
        re_pct: 70,
        rp_pct: 40,
        ki67_pct: 35
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2neg']);
      expect(result.canClassify).toBe(true);
    });

    it('HER2− y RE ≥ 1 % con RP < 20 % -> luminal_b_her2neg', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'negative',
        re_pct: 80,
        rp_pct: 5,
        ki67_pct: 12
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2neg']);
    });

    it('HER2− y RE ≥ 1 % sin Ki-67 o RP -> luminal_b_her2neg con warning requerido', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'negative',
        re_pct: 60,
        rp_pct: null,
        ki67_pct: null
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2neg']);
      expect(result.warnings).toContain('subtipo luminal inferido sin Ki-67/RP');
    });

    it('HER2− y RE < 1 % y RP < 1 % -> triple_negativo', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'negative',
        re_pct: 0,
        rp_pct: 0
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['triple_negativo']);
      expect(result.canClassify).toBe(true);
    });
  });

  describe('3. HER2 equívoco (IHC 2+ sin ISH)', () => {
    it('HER2 equívoco y RE ≥ 1 % con Ki-67 bajo y RP alto -> luminal_b_her2pos + luminal_a', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'equivocal',
        re_pct: 85,
        rp_pct: 40,
        ki67_pct: 10
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2pos', 'luminal_a']);
    });

    it('HER2 equívoco y RE ≥ 1 % sin Ki-67 -> luminal_b_her2pos + luminal_b_her2neg con warning', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'equivocal',
        re_pct: 75,
        rp_pct: 10
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['luminal_b_her2pos', 'luminal_b_her2neg']);
      expect(result.warnings).toContain('subtipo luminal inferido sin Ki-67/RP');
    });

    it('HER2 equívoco y RE < 1 % -> her2_enriquecido + triple_negativo', () => {
      const profile: BiomarkerProfile = {
        her2_status: 'equivocal',
        re_pct: 0,
        rp_pct: 0
      };
      const result = classifyMolecularSubtypes(profile);
      expect(result.subtypes).toEqual(['her2_enriquecido', 'triple_negativo']);
    });
  });

  describe('4. Casos no clasificables', () => {
    it('Viñeta sin datos suficientes para clasificar -> canClassify = false y arreglo vacío', () => {
      const result = classifyMolecularSubtypes({
        vignette: 'Texto general sobre oncología médica sin biomarcadores.',
        title: 'Introducción'
      });
      expect(result.canClassify).toBe(false);
      expect(result.subtypes).toEqual([]);
    });
  });

  describe('5. Extracción desde vignette_data y texto clínico', () => {
    it('extrae correctamente desde vignette_data en formato tabular clásico', () => {
      const input = {
        vignette_data: [
          { label: 'Estadio patológico', value: 'ypT2 ypN0' },
          { label: 'HER2', value: '3+ (IHC)' },
          { label: 'RE / RP', value: '80 % / 30 %' }
        ]
      };
      const extracted = extractBiomarkers(input);
      expect(extracted.her2_status).toBe('positive');
      expect(extracted.re_pct).toBe(80);
      expect(extracted.rp_pct).toBe(30);

      const classified = classifyMolecularSubtypes(input);
      expect(classified.subtypes).toEqual(['luminal_b_her2pos']);
    });

    it('extrae correctamente HER2 equívoco desde texto libre de la viñeta', () => {
      const input = {
        vignette: 'Mujer de 48 años con carcinoma ductal infiltrante: RE 0 %, RP 0 %, Ki-67 50 %. HER2 por inmunohistoquímica: 2+ (equívoco). Contexto: recursos intermedios (Tier 2); hay hibridación in situ (FISH) disponible.'
      };
      const classified = classifyMolecularSubtypes(input);
      expect(classified.subtypes).toEqual(['her2_enriquecido', 'triple_negativo']);
    });
  });

  describe('6. Casos de regresión de HER2 solicitados por el coordinador', () => {
    it('"HER2 3+ (cociente HER2/CEP17 4.0)" -> positive', () => {
      const extracted = extractBiomarkers({
        vignette: 'Carcinoma ductal: HER2 3+ (cociente HER2/CEP17 4.0), RE 80 %, RP 20 %.'
      });
      expect(extracted.her2_status).toBe('positive');
    });

    it('"IHC 2+, FISH amplificado (ratio 2.0)" -> positive', () => {
      const extracted = extractBiomarkers({
        vignette: 'Biopsia con IHC 2+, FISH amplificado (ratio 2.0). RE 0 %, RP 0 %.'
      });
      expect(extracted.her2_status).toBe('positive');
    });

    it('"HER2 0" -> negative', () => {
      const extracted = extractBiomarkers({
        vignette: 'Tumor primario con HER2 0, RE 0 %, RP 0 %.'
      });
      expect(extracted.her2_status).toBe('negative');
    });

    it('"IHC 2+ ISH no amplificado" -> negative (low)', () => {
      const extracted = extractBiomarkers({
        vignette: 'Biopsia que reporta IHC 2+ ISH no amplificado, RE 90 %, RP 60 %.'
      });
      expect(extracted.her2_status).toBe('negative');
    });

    it('"HER2 negativo estricto (HER2 0)" -> negative', () => {
      const extracted = extractBiomarkers({
        vignette: 'Carcinoma con HER2 negativo estricto (HER2 0), RE 0 %, RP 0 %.'
      });
      expect(extracted.her2_status).toBe('negative');
    });

    it('"Ki-67 30 %, HER2 3+" -> positive', () => {
      const extracted = extractBiomarkers({
        vignette: 'Paciente con Ki-67 30 %, HER2 3+, RE 70 %, RP 40 %.'
      });
      expect(extracted.her2_status).toBe('positive');
    });

    it('vignette_data con campos dedicados y números decimales en ratio no confunde 0 con negativo', () => {
      const extracted = extractBiomarkers({
        vignette_data: [
          { label: 'HER2', value: '3+ (cociente HER2/CEP17 4.0)' },
          { label: 'RE', value: '0 %' }
        ]
      });
      expect(extracted.her2_status).toBe('positive');
    });
  });
});
