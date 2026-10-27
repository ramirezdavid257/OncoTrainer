export interface QuestionOption {
  letter: string;
  body: string;
  hint?: string;
  is_correct: boolean;
  explanation: string;
}

export interface QuestionData {
  tier?: number;
  stem: string;
  vignette?: string;
  options: QuestionOption[];
  trial_dois?: string[];
  rationale?: string;
  guideline_ref?: string;
}

export interface QuestionValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateQuestion(data: QuestionData): QuestionValidationResult {
  const errors: string[] = [];

  // 1. Opciones deben existir y ser un arreglo
  if (!data || !Array.isArray(data.options)) {
    errors.push('La pregunta no contiene un arreglo de opciones válido');
    return { valid: false, errors };
  }

  // 2. Exactamente 5 opciones (A–E)
  if (data.options.length !== 5) {
    errors.push(`Debe haber exactamente 5 opciones (tiene ${data.options.length})`);
  }

  // 3. Letras A, B, C, D, E en orden estricto
  const expectedLetters = ['A', 'B', 'C', 'D', 'E'];
  const actualLetters = data.options.map((o) => o.letter);

  for (let i = 0; i < data.options.length; i++) {
    if (i < expectedLetters.length && actualLetters[i] !== expectedLetters[i]) {
      errors.push(`La opción en posición ${i + 1} debe tener letra '${expectedLetters[i]}' (tiene '${actualLetters[i]}')`);
    }
  }

  // 4. Exactamente 1 opción correcta
  const correctOptions = data.options.filter((o) => o.is_correct === true);
  if (correctOptions.length === 0) {
    errors.push('No hay ninguna opción marcada como correcta (se requiere exactamente 1)');
  } else if (correctOptions.length > 1) {
    errors.push(`Hay ${correctOptions.length} opciones marcadas como correctas (se requiere exactamente 1)`);
  }

  // 5. Explicación obligatoria y no vacía en cada opción
  data.options.forEach((opt, idx) => {
    if (!opt.explanation || opt.explanation.trim().length === 0) {
      errors.push(`La opción ${opt.letter || idx + 1} no tiene explicación clínica`);
    }
    if (!opt.body || opt.body.trim().length === 0) {
      errors.push(`La opción ${opt.letter || idx + 1} tiene cuerpo de texto vacío`);
    }
  });

  // 6. Tier obligatorio (1, 2 o 3)
  if (data.tier === undefined || data.tier === null) {
    errors.push('El Tier es obligatorio');
  } else if (![1, 2, 3].includes(data.tier)) {
    errors.push(`El Tier debe ser 1, 2 o 3 (recibido: ${data.tier})`);
  }

  // 7. Ensayos con DOI
  if (!data.trial_dois || data.trial_dois.length === 0) {
    errors.push('Debe referenciar al menos 1 ensayo clínico por su DOI');
  } else {
    const doiRegex = /^10\.\d{4,9}\/\S+$/;
    for (const doi of data.trial_dois) {
      if (!doiRegex.test(doi)) {
        errors.push(`El DOI '${doi}' no tiene un formato válido (debe iniciar con 10.)`);
      }
    }
  }

  // 8. Contexto clínico y recursos en el enunciado/viñeta
  const textToCheck = `${data.vignette || ''} ${data.stem || ''}`.toLowerCase();
  const mentionsContext =
    textToCheck.includes('contexto') ||
    textToCheck.includes('recurso') ||
    textToCheck.includes('tier') ||
    textToCheck.includes('disponibil') ||
    textToCheck.includes('óptim') ||
    textToCheck.includes('restringid') ||
    textToCheck.includes('intermedio');

  if (!mentionsContext) {
    errors.push('El enunciado o la viñeta clínica debe declarar explícitamente el contexto de recursos (ej. "Contexto: recursos óptimos / restringidos")');
  }

  return {
    valid: errors.length === 0,
    errors
  };
}
