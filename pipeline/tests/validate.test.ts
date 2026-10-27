import { describe, it, expect } from 'vitest';
import { validateQuestion, QuestionData } from '../src/validate/questionValidator';

describe('F3.1 - Validador de Reglas Clínicas de Preguntas y Casos (pipeline/src/validate)', () => {
  const baseValidQuestion: QuestionData = {
    tier: 1,
    stem: '¿Cuál es la conducta adyuvante sistémica recomendada? (Contexto: recursos óptimos [Tier 1]).',
    vignette: 'Paciente de 50 años con cáncer de mama temprano HER2+ y enfermedad residual tras neoadyuvancia.',
    trial_dois: ['10.1056/NEJMoa1814017'],
    options: [
      {
        letter: 'A',
        body: 'Trastuzumab emtansina (T-DM1) 14 ciclos.',
        is_correct: true,
        explanation: 'Correcta según ensayo KATHERINE con reducción del 50 % en recurrencia o muerte.'
      },
      {
        letter: 'B',
        body: 'Trastuzumab más pertuzumab 1 año.',
        is_correct: false,
        explanation: 'Incorrecta frente a T-DM1 en enfermedad residual post-neoadyuvancia.'
      },
      {
        letter: 'C',
        body: 'Trastuzumab monoterapia hasta completar 1 año.',
        is_correct: false,
        explanation: 'Incorrecta en Tier 1; solo reservada para entornos con restricción extrema (Tier 3).'
      },
      {
        letter: 'D',
        body: 'Trastuzumab deruxtecan (T-DXd) 14 ciclos.',
        is_correct: false,
        explanation: 'Incorrecta; actualmente aprobado en enfermedad metastásica, en estudio adyuvante.'
      },
      {
        letter: 'E',
        body: 'Observación clínica sin tratamiento anti-HER2.',
        is_correct: false,
        explanation: 'Incorrecta; conlleva alto riesgo de recaída sistémica precoz.'
      }
    ]
  };

  it('valida exitosamente una pregunta que cumple todas las reglas clínicas y de Tiers', () => {
    const result = validateQuestion(baseValidQuestion);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  describe('Regla: exactamente 1 opción correcta', () => {
    it('rechaza una pregunta con 0 opciones correctas', () => {
      const questionWithZeroCorrect: QuestionData = {
        ...baseValidQuestion,
        options: baseValidQuestion.options.map((opt) => ({ ...opt, is_correct: false }))
      };

      const result = validateQuestion(questionWithZeroCorrect);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'No hay ninguna opción marcada como correcta (se requiere exactamente 1)'
      );
    });

    it('rechaza una pregunta con 2 opciones correctas', () => {
      const questionWithTwoCorrect: QuestionData = {
        ...baseValidQuestion,
        options: baseValidQuestion.options.map((opt, idx) => ({
          ...opt,
          is_correct: idx === 0 || idx === 1
        }))
      };

      const result = validateQuestion(questionWithTwoCorrect);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain(
        'Hay 2 opciones marcadas como correctas (se requiere exactamente 1)'
      );
    });

    it('acepta cuando hay exactamente 1 opción correcta', () => {
      const result = validateQuestion(baseValidQuestion);
      expect(result.valid).toBe(true);
    });
  });

  describe('Regla: 5 opciones A–E en orden estricto con explicaciones', () => {
    it('rechaza cuando hay menos o más de 5 opciones', () => {
      const questionWithFourOptions: QuestionData = {
        ...baseValidQuestion,
        options: baseValidQuestion.options.slice(0, 4)
      };

      const result = validateQuestion(questionWithFourOptions);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('Debe haber exactamente 5 opciones (tiene 4)');
    });

    it('rechaza cuando las letras de las opciones están desordenadas o repetidas', () => {
      const questionWithBadLetters: QuestionData = {
        ...baseValidQuestion,
        options: baseValidQuestion.options.map((opt, idx) => ({
          ...opt,
          letter: idx === 1 ? 'A' : opt.letter
        }))
      };

      const result = validateQuestion(questionWithBadLetters);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes("debe tener letra 'B'"))).toBe(true);
    });

    it('rechaza cuando alguna opción tiene explicación vacía', () => {
      const questionWithEmptyExplanation: QuestionData = {
        ...baseValidQuestion,
        options: baseValidQuestion.options.map((opt, idx) => ({
          ...opt,
          explanation: idx === 2 ? '   ' : opt.explanation
        }))
      };

      const result = validateQuestion(questionWithEmptyExplanation);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('La opción C no tiene explicación clínica');
    });
  });

  describe('Regla: evidencia por DOI y contexto explícito de recursos', () => {
    it('rechaza cuando no hay DOIs de ensayos o el formato es inválido', () => {
      const questionWithoutDoi: QuestionData = {
        ...baseValidQuestion,
        trial_dois: []
      };
      const result1 = validateQuestion(questionWithoutDoi);
      expect(result1.valid).toBe(false);
      expect(result1.errors).toContain('Debe referenciar al menos 1 ensayo clínico por su DOI');

      const questionWithBadDoi: QuestionData = {
        ...baseValidQuestion,
        trial_dois: ['invalid_doi_without_prefix']
      };
      const result2 = validateQuestion(questionWithBadDoi);
      expect(result2.valid).toBe(false);
      expect(result2.errors.some((e) => e.includes('no tiene un formato válido'))).toBe(true);
    });

    it('rechaza cuando falta el Tier o es un valor fuera de 1, 2, 3', () => {
      const questionWithBadTier: QuestionData = {
        ...baseValidQuestion,
        tier: 4
      };
      const result = validateQuestion(questionWithBadTier);
      expect(result.valid).toBe(false);
      expect(result.errors).toContain('El Tier debe ser 1, 2 o 3 (recibido: 4)');
    });

    it('rechaza cuando el enunciado y la viñeta omiten declarar el contexto de recursos', () => {
      const questionWithoutContext: QuestionData = {
        ...baseValidQuestion,
        vignette: 'Paciente de 50 años tratada con quimioterapia.',
        stem: '¿Cuál es la conducta adyuvante recomendada?'
      };
      const result = validateQuestion(questionWithoutContext);
      expect(result.valid).toBe(false);
      expect(result.errors.some((e) => e.includes('debe declarar explícitamente el contexto de recursos'))).toBe(true);
    });
  });
});
