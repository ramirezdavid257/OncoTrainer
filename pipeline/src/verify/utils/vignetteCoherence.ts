/**
 * Control de Coherencia Clínica Viñeta ↔ Justificaciones
 *
 * Verifica que la viñeta clínica, la justificación general ('rationale') y las
 * justificaciones de cada opción ('explanation') describan con exactitud a la misma
 * paciente: misma edad, mismo estado menopáusico, mismo estadio/TNM, mismo Ki-67 y mismos receptores.
 */

export interface OptionItem {
  letter?: string;
  body?: string;
  is_correct?: boolean;
  explanation?: string;
}

export interface VignetteCoherenceInput {
  vignette: string;
  vignette_data?: Record<string, unknown> | null;
  rationale: string;
  options?: OptionItem[];
}

export interface VignetteCoherenceResult {
  passed: boolean;
  failures: string[];
  details: {
    age?: { vignette: number | null; rationaleAge: number | null; mismatch: boolean };
    menopause?: { vignette: string | null; rationaleMismatch: string | null };
    ki67?: { vignette: number | null; rationaleKi67: number | null; mismatch: boolean };
    receptors?: { vignetteRe?: number | null; mismatch: boolean; note?: string };
    her2?: { vignetteHer2?: string; mismatch: boolean; note?: string };
    stage?: { vignetteStage?: string; mismatch: boolean; note?: string };
  };
}

export function checkVignetteRationaleCoherence(input: VignetteCoherenceInput): VignetteCoherenceResult {
  const failures: string[] = [];
  const details: VignetteCoherenceResult['details'] = {};

  const vignette = input.vignette || '';
  const rationale = input.rationale || '';
  const allTexts = [
    rationale,
    ...(input.options || []).map((o) => `${o.body || ''} ${o.explanation || ''}`)
  ].join('\n');

  // =========================================================================
  // 1. EDAD
  // =========================================================================
  let vAge: number | null = null;
  if (input.vignette_data && typeof input.vignette_data.age === 'number') {
    vAge = input.vignette_data.age;
  } else {
    const ageMatch = vignette.match(/\b(?:paciente|mujer|femenina)\s+(?:de\s+)?(\d{2})\s*a[ñn]os\b/i) ||
                     vignette.match(/\b(\d{2})\s*a[ñn]os\b/i);
    if (ageMatch) {
      vAge = parseInt(ageMatch[1], 10);
    }
  }

  if (vAge !== null) {
    // Buscar menciones de edad atribuidas a la paciente en la justificación o explicaciones
    // Ignorar cuando se hable de estudios: "mediana de edad de X años", "pacientes ≥X años en el estudio"
    const patientAgeMatches = allTexts.matchAll(/(?<!mediana\s+de\s+edad\s+de\s+)(?<!estudio\s+[^.]*?)(?<!ensayo\s+[^.]*?)\b(?:esta|la)\s+paciente\s+(?:de\s+)?(\d{2})\s*a[ñn]os\b/gi);
    for (const m of patientAgeMatches) {
      const citedAge = parseInt(m[1], 10);
      if (citedAge !== vAge) {
        failures.push(`Incoherencia en edad: la viñeta describe a una paciente de ${vAge} años, pero la justificación cita ${citedAge} años.`);
        details.age = { vignette: vAge, rationaleAge: citedAge, mismatch: true };
        break;
      }
    }
  }

  // =========================================================================
  // 2. ESTADO MENOPÁUSICO
  // =========================================================================
  const vPre = /\bpremenop[aá]usica\b/i.test(vignette);
  const vPost = /\bpos(?:t)?menop[aá]usica\b/i.test(vignette);

  if (vPre && !vPost) {
    // Viñeta premenopáusica: justificación no debe atribuir estado posmenopáusico a esta paciente
    const postMatches = [
      /(?:esta|la)\s+paciente\s+(?:es\s+)?(?:una\s+mujer\s+)?posmenop[aá]usica/i,
      /(?:al ser|siendo|como)\s+(?:una\s+)?(?:paciente\s+)?posmenop[aá]usica/i,
      /(?:en|para)\s+(?:esta\s+)(?:paciente\s+)?posmenop[aá]usica/i,
      /\bposmenop[aá]usica\s+como\s+el\s+caso\b/i
    ];
    for (const reg of postMatches) {
      const m = reg.exec(allTexts);
      if (m) {
        failures.push(`Incoherencia en estado menopáusico: la viñeta describe a una paciente premenopáusica, pero la justificación afirma que es posmenopáusica ("${m[0]}").`);
        details.menopause = { vignette: 'premenopausal', rationaleMismatch: m[0] };
        break;
      }
    }
  } else if (vPost && !vPre) {
    // Viñeta posmenopáusica: justificación no debe atribuir estado premenopáusico a esta paciente
    const preMatches = [
      /(?:esta|la)\s+paciente\s+(?:es\s+)?(?:una\s+mujer\s+)?premenop[aá]usica/i,
      /(?:al ser|siendo|como)\s+(?:una\s+)?(?:paciente\s+)?premenop[aá]usica/i,
      /(?:en|para)\s+(?:esta\s+)(?:paciente\s+)?premenop[aá]usica/i,
      /\bpremenop[aá]usica\s+como\s+el\s+caso\b/i
    ];
    for (const reg of preMatches) {
      const m = reg.exec(allTexts);
      if (m) {
        failures.push(`Incoherencia en estado menopáusico: la viñeta describe a una paciente posmenopáusica, pero la justificación afirma que es premenopáusica ("${m[0]}").`);
        details.menopause = { vignette: 'postmenopausal', rationaleMismatch: m[0] };
        break;
      }
    }
  }

  // =========================================================================
  // 3. Ki-67
  // =========================================================================
  let vKi67: number | null = null;
  if (input.vignette_data && typeof input.vignette_data.ki67_pct === 'number') {
    vKi67 = input.vignette_data.ki67_pct;
  } else {
    const kiMatch = vignette.match(/\bki-?67\s*(?:del\s*)?(\d{1,2})\s*%/i);
    if (kiMatch) {
      vKi67 = parseInt(kiMatch[1], 10);
    }
  }

  if (vKi67 !== null) {
    // Buscar en la justificación menciones explícitas de Ki-67 del tumor de la paciente
    const patientKiMatches = allTexts.matchAll(/(?<!ensayo\s+[^.]*?)(?<!estudio\s+[^.]*?)(?<!criterio\s+[^.]*?)(?:esta\s+paciente|su\s+tumor|tumor\s+con|presenta)\s+(?:un\s+)?ki-?67\s*(?:del\s*)?(\d{1,2})\s*%/gi);
    for (const m of patientKiMatches) {
      const citedKi = parseInt(m[1], 10);
      if (citedKi !== vKi67) {
        failures.push(`Incoherencia en Ki-67: la viñeta describe un Ki-67 del ${vKi67} %, pero la justificación cita un ${citedKi} % para la paciente.`);
        details.ki67 = { vignette: vKi67, rationaleKi67: citedKi, mismatch: true };
        break;
      }
    }
  }

  // =========================================================================
  // 4. RECEPTORES HORMONALES (RE / RP)
  // =========================================================================
  const isVignetteReNegative = /\b(?:re\s*0\s*%|receptores\s+de\s+estr[oó]genos?\s*(?:negativos?|0\s*%))/i.test(vignette);
  const isVignetteRePositive = /\b(?:re\s*[1-9]\d*\s*%|receptores\s+de\s+estr[oó]genos?\s*positivos?)/i.test(vignette);

  if (isVignetteReNegative) {
    // Si la viñeta es RE 0 / negativo, la justificación no debe tratarlo como tumor RH+ / RE+
    const rePosMatch = allTexts.match(/(?:al ser|siendo|como|en\s+esta\s+paciente\s+con)\s+(?:un\s+)?(?:carcinoma|tumor|c[aá]ncer)?\s*(?:de\s+mama\s+)?(?:receptor(?:es)?\s+hormonal(?:es)?\s+positivo|rh\+|re\s+positivo)/i);
    if (rePosMatch) {
      failures.push(`Incoherencia en receptores: la viñeta documenta RE negativo (0 %), pero la justificación asume tumor receptor hormonal positivo ("${rePosMatch[0]}").`);
      details.receptors = { mismatch: true, note: rePosMatch[0] };
    }
  } else if (isVignetteRePositive) {
    // Si la viñeta es RE positivo (>10 %), no debe decir que es triple negativo
    const tnMatch = allTexts.match(/(?:al ser|siendo|como|en\s+esta\s+paciente\s+con)\s+(?:un\s+)?c[aá]ncer\s+de\s+mama\s+triple\s+negativo/i);
    if (tnMatch) {
      failures.push(`Incoherencia en receptores: la viñeta documenta tumor RE positivo, pero la justificación afirma que es triple negativo ("${tnMatch[0]}").`);
      details.receptors = { mismatch: true, note: tnMatch[0] };
    }
  }

  // =========================================================================
  // 5. HER2 STATUS
  // =========================================================================
  const isVignetteHer2Neg = /\b(?:her2\s*(?:negativo|0|1\+)|ihc\s*(?:0|1\+))/i.test(vignette) && !/\bihc\s*3\+\b/i.test(vignette);
  const isVignetteHer2Pos = /\b(?:her2\s*(?:positivo|3\+)|ihc\s*3\+|fish\s+amplificado)/i.test(vignette);

  if (isVignetteHer2Neg) {
    const her2PosMatch = allTexts.match(/(?:en\s+esta\s+paciente|al\s+tratarse\s+de\s+un\s+tumor|presenta\s+un\s+tumor)\s+(?:con\s+sobreexpresi[oó]n\s+de\s+her2|her2\s+positivo)/i);
    if (her2PosMatch) {
      failures.push(`Incoherencia en HER2: la viñeta documenta HER2 negativo, pero la justificación afirma que es HER2 positivo ("${her2PosMatch[0]}").`);
      details.her2 = { mismatch: true, note: her2PosMatch[0] };
    }
  } else if (isVignetteHer2Pos) {
    const her2NegMatch = allTexts.match(/(?:en\s+esta\s+paciente|al\s+tratarse\s+de\s+un\s+tumor)\s+her2\s+negativo/i);
    if (her2NegMatch) {
      failures.push(`Incoherencia en HER2: la viñeta documenta HER2 positivo, pero la justificación afirma que es HER2 negativo ("${her2NegMatch[0]}").`);
      details.her2 = { mismatch: true, note: her2NegMatch[0] };
    }
  }

  // =========================================================================
  // 6. ESTADIO TEMPRANO VS METASTÁSICO
  // =========================================================================
  const isVignetteMetastatic = /\b(?:met[aá]stasis\s+(?:[oó]seas|hep[aá]ticas|pulmonares|pleurales|cerebrales)|estadio\s+iv\b|c[aá]ncer\s+de\s+mama\s+metast[aá]sico)\b/i.test(vignette);
  const isVignetteEarly = /\b(?:carcinoma\s+operable|adyuvante|neoadyuvante|tumorectom[ií]a|mastectom[ií]a|ganglio\s+centinela|pt\d|cn\d)\b/i.test(vignette) && !isVignetteMetastatic;

  if (isVignetteEarly) {
    const metaMatch = allTexts.match(/(?:primera|segunda)\s+l[ií]nea\s+metast[aá]sica\s+para\s+esta\s+paciente/i);
    if (metaMatch) {
      failures.push(`Incoherencia en estadio: la viñeta describe cáncer de mama temprano/operable, pero la justificación propone manejo metastásico ("${metaMatch[0]}").`);
      details.stage = { mismatch: true, note: metaMatch[0] };
    }
  } else if (isVignetteMetastatic) {
    const adjMatch = allTexts.match(/tratamiento\s+adyuvante\s+curativo\s+tras\s+cirug[ií]a\s+en\s+esta\s+paciente/i);
    if (adjMatch) {
      failures.push(`Incoherencia en estadio: la viñeta describe enfermedad metastásica, pero la justificación propone tratamiento adyuvante curativo ("${adjMatch[0]}").`);
      details.stage = { mismatch: true, note: adjMatch[0] };
    }
  }

  return {
    passed: failures.length === 0,
    failures,
    details
  };
}
