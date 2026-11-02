/**
 * pipeline/src/utils/molecularSubtype.ts
 * 
 * Regla de clasificación determinista por subtipo molecular para cáncer de mama:
 * 1. Luminal A
 * 2. Luminal B HER2 negativo
 * 3. Luminal B HER2 positivo
 * 4. HER2 enriquecido
 * 5. Triple negativo
 * 
 * Basada en la decisión clínica del Dr. David Ramírez y consensos internacionales (St. Gallen / ASCO-CAP).
 */

export type MolecularSubtype =
  | 'luminal_a'
  | 'luminal_b_her2neg'
  | 'luminal_b_her2pos'
  | 'her2_enriquecido'
  | 'triple_negativo';

export const MOLECULAR_SUBTYPE_LABELS: Record<MolecularSubtype, string> = {
  luminal_a: 'Luminal A',
  luminal_b_her2neg: 'Luminal B HER2−',
  luminal_b_her2pos: 'Luminal B HER2+',
  her2_enriquecido: 'HER2 enriquecido',
  triple_negativo: 'Triple negativo'
};

export interface BiomarkerProfile {
  re_pct?: number | null;
  rp_pct?: number | null;
  ki67_pct?: number | null;
  her2_status?: 'positive' | 'negative' | 'equivocal' | null;
}

export interface ClassificationResult {
  subtypes: MolecularSubtype[];
  warnings: string[];
  extractedProfile: BiomarkerProfile;
  canClassify: boolean;
}

/**
 * Extrae el estado de HER2 ('positive' | 'negative' | 'equivocal') siguiendo el orden clínico estricto:
 * (1) Positivo explícito (IHC 3+, ISH/FISH amplificado, positivo sin negativo ni no amplificado)
 * (2) Equívoco (2+ sin ISH)
 * (3) Negativo explícito (IHC 0, IHC 1+, 2+ con ISH no amplificado, HER2 negativo, HER2 0),
 *     con 0 y 1+ evaluados como token junto a HER2/IHC, nunca como subcadena suelta.
 */
export function extractHer2Status(text: string, isHer2Field: boolean = false): 'positive' | 'negative' | 'equivocal' | null {
  if (!text) return null;
  const t = text.trim();

  // Comprobar si hay negación explícita de amplificación
  const hasNoAmplificado = /\b(?:no\s+amplificado|sin\s+amplificaci[óo]n|ish\s+no\s+amplificado|fish\s+no\s+amplificado|ish\s+negativo|fish\s+negativo|cish\s+negativo)\b/i.test(t);

  // (1) POSITIVO EXPLÍCITO:
  // - IHC 3+, 3+ (con token HER2/IHC o en campo dedicado a HER2)
  // - ISH / FISH / CISH amplificado (sin "no")
  // - "positivo" / "+" en contexto HER2 (sin "negativo" ni "no amplificado")
  const has3Plus = isHer2Field
    ? (/\b3\+(?!\+)/i.test(t) || /(?:ihc|inmunohistoqu[íi]mica)?\s*3\+/i.test(t))
    : (/(?:her2|ihc|inmunohistoqu[íi]mica)[^\n\r.,;]*\b3\+(?!\+)/i.test(t) || /\bher2\s*[:=]?\s*3\+(?!\+)/i.test(t));

  const hasIshAmplificado = !hasNoAmplificado && (
    /\b(?:[fi]?ish|hibridaci[óo]n\s+in\s+situ)[^\n\r.,;]*(?:amplificad[oa]|amplificaci[óo]n|positivo)\b/i.test(t) ||
    /\b(?:amplificad[oa]|positivo)\s+por\s+(?:[fi]?ish|hibridaci[óo]n)/i.test(t)
  );

  const hasHer2PositivoDirecto = isHer2Field
    ? (/\bpositivo\b/i.test(t) && !/\bnegativo\b/i.test(t) && !hasNoAmplificado)
    : (/(?:her2|c-erbb2)[^\n\r.,;]*\b(?:positivo|\+)\b/i.test(t) && !/(?:her2|c-erbb2)[^\n\r.,;]*\bnegativo\b/i.test(t) && !hasNoAmplificado);

  if (has3Plus || hasIshAmplificado || hasHer2PositivoDirecto) {
    return 'positive';
  }

  // (2) EQUÍVOCO:
  // - 2+ sin ISH (o 2+ con ISH pendiente/sin ISH)
  // Nota: si tenía FISH amplificado ya retornó 'positive' en (1).
  // Si tiene ISH no amplificado debe caer en (3) negativo.
  const has2Plus = isHer2Field
    ? (/\b2\+(?!\+)/i.test(t) || /equ[íi]voco/i.test(t))
    : (/(?:her2|ihc|inmunohistoqu[íi]mica)[^\n\r.,;]*\b2\+(?!\+)/i.test(t) || /\bher2\s*[:=]?\s*2\+(?!\+)/i.test(t) || /\bher2\s+equ[íi]voco\b/i.test(t) || /\b2\+\s*\(equ[íi]voco\)/i.test(t));

  if (has2Plus && !hasNoAmplificado && !/\bnegativo\b/i.test(t)) {
    return 'equivocal';
  }

  // (3) NEGATIVO EXPLÍCITO:
  // - IHC 0, IHC 1+
  // - 2+ con ISH no amplificado
  // - HER2 negativo, HER2 0, HER2 1+, HER2-
  // 0 y 1+ solo como token junto a HER2/IHC, NUNCA como subcadena suelta (ej. "2.0", "4.0", "10 %" no son 0).
  const has0Or1Plus = isHer2Field
    ? (
        /\b(?:ihc\s*)?(?:0|1\+(?!\+))\b/i.test(t) ||
        /(?:^|[^\d.])(?:0|1\+(?!\+))(?:[^\d.]|$)/i.test(t)
      ) && !/\b\d+\s*%/i.test(t.replace(/\b(?:0|1\+(?!\+))\b/, ''))
    : (
        /(?:her2|ihc|inmunohistoqu[íi]mica)[^\n\r.,;]*\b(?:0|1\+(?!\+))\b/i.test(t) ||
        /\bher2\s*[:=]?\s*(?:0|1\+(?!\+))\b/i.test(t) ||
        /\bher2\s+(?:0|1\+(?!\+))\b/i.test(t)
      );

  const hasHer2NegativoDirecto = isHer2Field
    ? (/\bnegativo\b/i.test(t) || hasNoAmplificado)
    : (
        /(?:her2|c-erbb2)[^\n\r.,;]*\bnegativo\b/i.test(t) ||
        /\bher2\s*-\b/i.test(t) ||
        /\bher2\s+negativo\b/i.test(t) ||
        hasNoAmplificado ||
        /\bnegativo\s+estricto\b/i.test(t)
      );

  if (has0Or1Plus || hasHer2NegativoDirecto || (has2Plus && hasNoAmplificado)) {
    return 'negative';
  }

  return null;
}

/**
 * Normaliza y extrae el perfil de biomarcadores (RE, RP, Ki-67, HER2) a partir de
 * vignette_data estructurado o del texto clínico disponible (viñeta, título, stem, opciones).
 */
export function extractBiomarkers(input: {
  vignette_data?: unknown;
  vignette?: string | null;
  title?: string | null;
  stem?: string | null;
  options?: unknown;
}): BiomarkerProfile {
  const profile: BiomarkerProfile = {
    re_pct: null,
    rp_pct: null,
    ki67_pct: null,
    her2_status: null
  };

  // 1. Si vignette_data es un objeto estructurado directo
  if (input.vignette_data && typeof input.vignette_data === 'object' && !Array.isArray(input.vignette_data)) {
    const vd = input.vignette_data as Record<string, unknown>;
    if (typeof vd.re_pct === 'number') profile.re_pct = vd.re_pct;
    if (typeof vd.rp_pct === 'number') profile.rp_pct = vd.rp_pct;
    if (typeof vd.ki67_pct === 'number') profile.ki67_pct = vd.ki67_pct;
    if (typeof vd.her2_status === 'string' && ['positive', 'negative', 'equivocal'].includes(vd.her2_status)) {
      profile.her2_status = vd.her2_status as 'positive' | 'negative' | 'equivocal';
    }
  }

  // 2. Si vignette_data es un array de { label, value }
  if (Array.isArray(input.vignette_data)) {
    for (const item of input.vignette_data) {
      if (!item || typeof item !== 'object') continue;
      const label = String(item.label || '').trim().toLowerCase();
      const value = String(item.value || '').trim().toLowerCase();

      // RE / RP combinados (ej. "80 % / 30 %", "0 % / 0 %")
      if (label.includes('re') && label.includes('rp')) {
        const match = value.match(/(\d+)\s*%\s*\/\s*(\d+)\s*%/);
        if (match) {
          if (profile.re_pct === null) profile.re_pct = parseInt(match[1], 10);
          if (profile.rp_pct === null) profile.rp_pct = parseInt(match[2], 10);
        }
      }

      // Si el label es general (ej. "biomarcadores", "inmunohistoquímica", "patología"), buscar en value
      if (label.includes('biomarcador') || label.includes('ihq') || label.includes('inmuno') || label.includes('patolog')) {
        if (profile.re_pct === null) {
          const reM = value.match(/(?:re|receptor(?:es)?\s+de\s+estr[oó]geno[s]?)\s*[:=]?\s*(\d+)\s*%/i);
          if (reM) profile.re_pct = parseInt(reM[1], 10);
        }
        if (profile.rp_pct === null) {
          const rpM = value.match(/(?:rp|receptor(?:es)?\s+de\s+progesterona)\s*[:=]?\s*(\d+)\s*%/i);
          if (rpM) profile.rp_pct = parseInt(rpM[1], 10);
        }
        if (profile.ki67_pct === null) {
          const kiM = value.match(/ki-?67\s*[:=]?\s*(\d+)\s*%/i);
          if (kiM) profile.ki67_pct = parseInt(kiM[1], 10);
        }
        if (profile.her2_status === null) {
          const her2St = extractHer2Status(value, false);
          if (her2St) profile.her2_status = her2St;
        }
      }

      // RE individual
      if ((label === 're' || label.includes('estr')) && profile.re_pct === null) {
        const match = value.match(/(\d+)\s*%/);
        if (match) {
          profile.re_pct = parseInt(match[1], 10);
        } else if (value.includes('negativo') || value.includes('0%')) {
          profile.re_pct = 0;
        } else if (value.includes('positivo')) {
          profile.re_pct = 100;
        }
      }

      // RP individual
      if ((label === 'rp' || label.includes('prog')) && profile.rp_pct === null) {
        const match = value.match(/(\d+)\s*%/);
        if (match) {
          profile.rp_pct = parseInt(match[1], 10);
        } else if (value.includes('negativo') || value.includes('0%')) {
          profile.rp_pct = 0;
        } else if (value.includes('positivo')) {
          profile.rp_pct = 100;
        }
      }

      // Ki-67
      if ((label.includes('ki') && label.includes('67')) && profile.ki67_pct === null) {
        const match = value.match(/(\d+)\s*%/);
        if (match) {
          profile.ki67_pct = parseInt(match[1], 10);
        }
      }

      // HER2
      if (label.includes('her2') && profile.her2_status === null) {
        profile.her2_status = extractHer2Status(value, true);
      }
    }
  }

  // 3. Extracción desde texto libre (vignette, title, stem)
  const fullText = [
    input.title || '',
    input.vignette || '',
    input.stem || ''
  ].join(' ');

  // HER2 en texto libre
  if (profile.her2_status === null) {
    profile.her2_status = extractHer2Status(fullText, false);
  }

  // RE / RP combinados en texto libre
  if (profile.re_pct === null || profile.rp_pct === null) {
    const combinedMatch = fullText.match(/re\s*[/y]\s*rp\s*[:=]?\s*(\d+)\s*%\s*[/y]\s*(\d+)\s*%/i);
    if (combinedMatch) {
      if (profile.re_pct === null) profile.re_pct = parseInt(combinedMatch[1], 10);
      if (profile.rp_pct === null) profile.rp_pct = parseInt(combinedMatch[2], 10);
    }
  }

  // RE en texto libre
  if (profile.re_pct === null) {
    const reMatch = fullText.match(/(?:\bre|receptor(?:es)?\s+de\s+estr[oó]geno[s]?)\s*[:=]?\s*(\d+)\s*%/i);
    if (reMatch) {
      profile.re_pct = parseInt(reMatch[1], 10);
    } else if (/\bre\s*(?:negativo|0\s*%)/i.test(fullText)) {
      profile.re_pct = 0;
    } else if (/\bre\s*positivo/i.test(fullText) || /receptores hormonales\s+positivos|\brh\s*\+/i.test(fullText)) {
      profile.re_pct = 100;
    } else if (/receptores hormonales\s+negativos|\brh\s*-|\brh\s+negativo/i.test(fullText)) {
      profile.re_pct = 0;
    }
  }

  // RP en texto libre
  if (profile.rp_pct === null) {
    const rpMatch = fullText.match(/(?:\brp|receptor(?:es)?\s+de\s+progesterona)\s*[:=]?\s*(\d+)\s*%/i);
    if (rpMatch) {
      profile.rp_pct = parseInt(rpMatch[1], 10);
    } else if (/\brp\s*(?:negativo|0\s*%)/i.test(fullText)) {
      profile.rp_pct = 0;
    } else if (/\brp\s*positivo/i.test(fullText)) {
      profile.rp_pct = 100;
    } else if (/receptores hormonales\s+negativos|\brh\s*-|\brh\s+negativo/i.test(fullText)) {
      profile.rp_pct = 0;
    }
  }

  // Ki-67 en texto libre
  if (profile.ki67_pct === null) {
    const kiMatch = fullText.match(/ki-?67\s*[:=]?\s*(\d+)\s*%/i);
    if (kiMatch) {
      profile.ki67_pct = parseInt(kiMatch[1], 10);
    }
  }

  return profile;
}

/**
 * Clasifica de forma determinista el o los subtipos moleculares aplicables
 * a partir de un perfil de biomarcadores o datos clínicos de la pregunta.
 * 
 * Reglas:
 * - HER2+ y RE ≥ 1%: luminal_b_her2pos
 * - HER2+ y RE < 1%: her2_enriquecido
 * - HER2− y RE ≥ 1%: Ki-67 < 20 % y RP ≥ 20 % → luminal_a; en otro caso → luminal_b_her2neg
 *   (si falta Ki-67 o RP → luminal_b_her2neg y marca warn "subtipo luminal inferido sin Ki-67/RP")
 * - HER2− y RE < 1 % y RP < 1 % → triple_negativo
 * - HER2 equívoco (IHC 2+ sin ISH): asigna los subtipos compatibles según RE
 *   (con RE ≥ 1 %: luminal_b_her2pos + el luminal HER2− que corresponda; con RE < 1 %: her2_enriquecido + triple_negativo).
 * - Preguntas de principios generales HER2+ (cardiotoxicidad, duración, criterios ISH) sin RE restrictivo:
 *   asigna [luminal_b_her2pos, her2_enriquecido].
 * - Si no es posible clasificar → retorna arreglo vacío con canClassify = false.
 */
export function classifyMolecularSubtypes(input: BiomarkerProfile | {
  vignette_data?: unknown;
  vignette?: string | null;
  title?: string | null;
  stem?: string | null;
  options?: unknown;
}): ClassificationResult {
  const profile: BiomarkerProfile = (typeof input === 'object' && input !== null && ('re_pct' in input || 'her2_status' in input))
    ? (input as BiomarkerProfile)
    : extractBiomarkers(input as { vignette_data?: unknown; vignette?: string | null; title?: string | null; stem?: string | null; options?: unknown });

  const warnings: string[] = [];
  const subtypes: MolecularSubtype[] = [];

  const { her2_status, re_pct, rp_pct, ki67_pct } = profile;

  // Rama 1: HER2 equívoco (IHC 2+ sin ISH)
  if (her2_status === 'equivocal') {
    if (re_pct !== null && re_pct !== undefined && re_pct >= 1) {
      // Con RE ≥ 1 %: luminal_b_her2pos + el luminal HER2- que corresponda
      let luminalHer2neg: MolecularSubtype = 'luminal_b_her2neg';
      if (ki67_pct !== null && ki67_pct !== undefined && rp_pct !== null && rp_pct !== undefined) {
        if (ki67_pct < 20 && rp_pct >= 20) {
          luminalHer2neg = 'luminal_a';
        } else {
          luminalHer2neg = 'luminal_b_her2neg';
        }
      } else {
        warnings.push('subtipo luminal inferido sin Ki-67/RP');
      }
      subtypes.push('luminal_b_her2pos', luminalHer2neg);
    } else if (re_pct !== null && re_pct !== undefined && re_pct < 1) {
      // Con RE < 1 %: her2_enriquecido + triple_negativo
      subtypes.push('her2_enriquecido', 'triple_negativo');
    } else {
      // HER2 equívoco sin RE especificado: compatible con ambos extremos según desarrollo
      warnings.push('HER2 equívoco sin estado de RE');
      subtypes.push('luminal_b_her2pos', 'her2_enriquecido');
    }
  }
  // Rama 2: HER2 positivo
  else if (her2_status === 'positive') {
    if (re_pct !== null && re_pct !== undefined) {
      if (re_pct >= 1) {
        subtypes.push('luminal_b_her2pos');
      } else {
        subtypes.push('her2_enriquecido');
      }
    } else {
      // HER2+ sin RE especificado (ej. toxicidad cardíaca general, duración de trastuzumab, criterios ISH)
      warnings.push('Aplica a todos los subtipos HER2+ (sin RE especificado)');
      subtypes.push('luminal_b_her2pos', 'her2_enriquecido');
    }
  }
  // Rama 3: HER2 negativo
  else if (her2_status === 'negative') {
    if (re_pct !== null && re_pct !== undefined && re_pct >= 1) {
      if (ki67_pct !== null && ki67_pct !== undefined && rp_pct !== null && rp_pct !== undefined) {
        if (ki67_pct < 20 && rp_pct >= 20) {
          subtypes.push('luminal_a');
        } else {
          subtypes.push('luminal_b_her2neg');
        }
      } else {
        warnings.push('subtipo luminal inferido sin Ki-67/RP');
        subtypes.push('luminal_b_her2neg');
      }
    } else if (
      (re_pct !== null && re_pct !== undefined && re_pct < 1) &&
      (rp_pct === null || rp_pct === undefined || rp_pct < 1)
    ) {
      subtypes.push('triple_negativo');
    } else {
      warnings.push('HER2− con estado hormonal indeterminado');
    }
  }
  // Rama 4: HER2 indeterminado o no declarado
  else {
    warnings.push('Estado de HER2 no especificado');
  }

  const canClassify = subtypes.length > 0;

  return {
    subtypes,
    warnings,
    extractedProfile: profile,
    canClassify
  };
}
