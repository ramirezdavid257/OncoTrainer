import { describe, it, expect } from 'vitest';
import {
  shuffleOptionsDeterministically,
  checkAnswerPositionBalance,
  checkLetterMention,
  type OptionItem
} from '../src/utils/shuffleOptions';

describe('F3.6 - Orden de las opciones y control answer_position_balance', () => {
  const sampleOptions: OptionItem[] = [
    { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Estándar en residual.' },
    { letter: 'B', body: 'Trastuzumab adyuvante por 1 año', is_correct: false, explanation: 'Brazo control inferior.' },
    { letter: 'C', body: 'Capecitabina por 8 ciclos', is_correct: false, explanation: 'Uso en TNBC.' },
    { letter: 'D', body: 'Observación', is_correct: false, explanation: 'Inadecuado.' },
    { letter: 'E', body: 'Pertuzumab solo', is_correct: false, explanation: 'Inadecuado.' }
  ];

  describe('shuffleOptionsDeterministically', () => {
    it('mezcla deterministamente las opciones: la misma semilla produce exactamente el mismo orden y letras', () => {
      const seed = 'Caso 1|¿Conducta más adecuada?|Mujer de 46 años HER2+';
      const res1 = shuffleOptionsDeterministically(sampleOptions, seed);
      const res2 = shuffleOptionsDeterministically(sampleOptions, seed);

      expect(res1.shuffled).toBe(true);
      expect(res2.shuffled).toBe(true);
      expect(res1.shuffledOptions.map((o) => o.body)).toEqual(res2.shuffledOptions.map((o) => o.body));
      expect(res1.shuffledOptions.map((o) => o.letter)).toEqual(['A', 'B', 'C', 'D', 'E']);
    });

    it('semillas distintas producen órdenes distintos', () => {
      const resA = shuffleOptionsDeterministically(sampleOptions, 'Semilla Alfa');
      const resB = shuffleOptionsDeterministically(sampleOptions, 'Semilla Beta');

      const bodiesA = resA.shuffledOptions.map((o) => o.body);
      const bodiesB = resB.shuffledOptions.map((o) => o.body);
      expect(bodiesA).not.toEqual(bodiesB);
    });

    it('se niega a mezclar si una opción menciona una letra explícita ("la opción A", "B)", etc.)', () => {
      const taintedOptions: OptionItem[] = [
        { letter: 'A', body: 'Trastuzumab', is_correct: true, explanation: 'Correcta.' },
        { letter: 'B', body: 'Docetaxel', is_correct: false, explanation: 'Incorrecta porque la opción A es superior.' },
        { letter: 'C', body: 'Paclitaxel', is_correct: false, explanation: 'Quimio.' },
        { letter: 'D', body: 'Ciclofosfamida', is_correct: false, explanation: 'Quimio.' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Inadecuado.' }
      ];

      const res = shuffleOptionsDeterministically(taintedOptions, 'semilla');
      expect(res.shuffled).toBe(false);
      expect(res.warning).toContain('menciona una letra explícita');
      // Mantiene el orden intacto
      expect(res.shuffledOptions[0].body).toBe('Trastuzumab');
    });

    it('se niega a mezclar si el rationale menciona una letra explícita', () => {
      const check = checkLetterMention(sampleOptions, 'Según el estudio, la opción B es incorrecta.');
      expect(check.mentioned).toBe(true);
      expect(check.detail).toContain('rationale');
    });
  });

  describe('checkAnswerPositionBalance', () => {
    it('pasa con balance equitativo en un lote de 5 opciones (1 por letra = 20 % cada una)', () => {
      const batch = [
        { id: '1', correctLetter: 'A' },
        { id: '2', correctLetter: 'B' },
        { id: '3', correctLetter: 'C' },
        { id: '4', correctLetter: 'D' },
        { id: '5', correctLetter: 'E' }
      ];

      const res = checkAnswerPositionBalance(batch);
      expect(res.passed).toBe(true);
      expect(res.dominantPercentage).toBe(20.0);
      expect(res.reason).toBeUndefined();
    });

    it('falla con severidad block si más del 40 % de las respuestas correctas cae en la misma letra', () => {
      // 5 preguntas, 3 con correcta 'A' -> 60 %
      const batch = [
        { id: '1', correctLetter: 'A' },
        { id: '2', correctLetter: 'A' },
        { id: '3', correctLetter: 'A' },
        { id: '4', correctLetter: 'B' },
        { id: '5', correctLetter: 'C' }
      ];

      const res = checkAnswerPositionBalance(batch);
      expect(res.passed).toBe(false);
      expect(res.severity).toBe('block');
      expect(res.dominantLetter).toBe('A');
      expect(res.dominantPercentage).toBe(60.0);
      expect(res.reason).toContain('60.0 % (> 40.0 % permitido)');
    });

    it('falla en un escenario de 15 preguntas donde todas las respuestas correctas son A (100 %)', () => {
      const batch = Array.from({ length: 15 }, (_, i) => ({
        id: `q-${i + 1}`,
        correctLetter: 'A'
      }));

      const res = checkAnswerPositionBalance(batch);
      expect(res.passed).toBe(false);
      expect(res.dominantPercentage).toBe(100.0);
    });

    it('se corrige volviendo a mezclar con salt hasta que ninguna letra supere el 40 %', () => {
      // 15 casos que originalmente tenían correcta en 'A'
      const cases = Array.from({ length: 15 }, (_, i) => ({
        id: `case-${i + 1}`,
        title: `Caso clínico número ${i + 1}`,
        options: [...sampleOptions]
      }));

      let balanced = false;
      let salt = 0;
      let finalCheck: ReturnType<typeof checkAnswerPositionBalance> | undefined;

      while (!balanced && salt < 10) {
        const candidateAnswers: Array<{ id: string; correctLetter: string }> = [];
        for (const c of cases) {
          const seed = `${c.title}|stem-${c.id}`;
          const { shuffledOptions } = shuffleOptionsDeterministically(
            c.options,
            seed,
            salt === 0 ? '' : `attempt_${salt}`
          );
          const correct = shuffledOptions.find((o) => o.is_correct);
          candidateAnswers.push({ id: c.id, correctLetter: correct!.letter! });
        }
        finalCheck = checkAnswerPositionBalance(candidateAnswers);
        if (finalCheck.passed) {
          balanced = true;
        } else {
          salt++;
        }
      }

      expect(balanced).toBe(true);
      expect(finalCheck?.dominantPercentage).toBeLessThanOrEqual(40.0);
    });
  });
});
