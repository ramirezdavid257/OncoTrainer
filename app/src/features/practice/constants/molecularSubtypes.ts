export type MolecularSubtypeKey =
  | 'luminal_a'
  | 'luminal_b_her2neg'
  | 'luminal_b_her2pos'
  | 'her2_enriquecido'
  | 'triple_negativo';

export const MOLECULAR_SUBTYPE_LABELS: Record<MolecularSubtypeKey, string> = {
  luminal_a: 'Luminal A',
  luminal_b_her2neg: 'Luminal B HER2−',
  luminal_b_her2pos: 'Luminal B HER2+',
  her2_enriquecido: 'HER2 enriquecido',
  triple_negativo: 'Triple negativo'
};

export interface MolecularSubtypeConfig {
  key: MolecularSubtypeKey;
  label: string;
  earlySlug: string;
  earlyTitle: string;
  metastaticSlug: string;
  metastaticTitle: string;
  biomarkers: string;
  clinicalNote: string;
}

export const MOLECULAR_SUBTYPE_CONFIG: MolecularSubtypeConfig[] = [
  {
    key: 'luminal_a',
    label: 'Luminal A',
    earlySlug: 'rh-adyuvante',
    earlyTitle: 'RH+/HER2− temprano',
    metastaticSlug: 'rh-metastasico',
    metastaticTitle: 'RH+/HER2− metastásico',
    biomarkers: 'RE ≥ 1 %, RP ≥ 20 %, Ki-67 < 20 %, HER2−',
    clinicalNote: 'Alta sensibilidad a hormonoterapia, baja quimiosensibilidad.'
  },
  {
    key: 'luminal_b_her2neg',
    label: 'Luminal B HER2−',
    earlySlug: 'rh-adyuvante',
    earlyTitle: 'RH+/HER2− temprano',
    metastaticSlug: 'rh-metastasico',
    metastaticTitle: 'RH+/HER2− metastásico',
    biomarkers: 'RE ≥ 1 %, Ki-67 ≥ 20 % o RP < 20 %, HER2−',
    clinicalNote: 'Mayor proliferación, consideración de quimioterapia adyuvante.'
  },
  {
    key: 'luminal_b_her2pos',
    label: 'Luminal B HER2+',
    earlySlug: 'her2-temprano',
    earlyTitle: 'HER2+ temprano: neoadyuvancia y adyuvancia',
    metastaticSlug: 'her2-metastasico',
    metastaticTitle: 'HER2+ metastásico',
    biomarkers: 'HER2 3+ (o ISH+), RE ≥ 1 %',
    clinicalNote: 'Doble blanco: bloqueo anti-HER2 + hormonoterapia de mantenimiento.'
  },
  {
    key: 'her2_enriquecido',
    label: 'HER2 enriquecido',
    earlySlug: 'her2-temprano',
    earlyTitle: 'HER2+ temprano: neoadyuvancia y adyuvancia',
    metastaticSlug: 'her2-metastasico',
    metastaticTitle: 'HER2+ metastásico',
    biomarkers: 'HER2 3+ (o ISH+), RE 0 % / RP 0 %',
    clinicalNote: 'Alta tasa de respuesta patológica completa con doble bloqueo anti-HER2.'
  },
  {
    key: 'triple_negativo',
    label: 'Triple negativo',
    earlySlug: 'tn-temprano',
    earlyTitle: 'Triple negativo temprano',
    metastaticSlug: 'tn-metastasico',
    metastaticTitle: 'Triple negativo metastásico',
    biomarkers: 'RE < 1 %, RP < 1 %, HER2 0-1+ (no amplificado)',
    clinicalNote: 'Quimioterapia neoadyuvante basada en platino / inmunoterapia según PD-L1.'
  }
];
