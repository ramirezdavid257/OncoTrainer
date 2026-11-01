import { describe, it, expect } from 'vitest';
import { checkTextIntegrity } from '../src/verify/utils/textIntegrity';

describe('text_integrity - Control de verificación de texto no mutilado', () => {
  it('detecta paréntesis vacíos "( )"', () => {
    const res = checkTextIntegrity(['DFS a 5 años del 81 % ( ), comparable a AC-TH']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('paréntesis vacíos "( )"');
  });

  it('detecta "vs )"', () => {
    const res = checkTextIntegrity(['ensayo HannaH con pCR de vs ) es la conducta estándar']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"vs )"');
  });

  it('detecta "; )"', () => {
    const res = checkTextIntegrity(['supervivencia global (14.4 meses vs 11.2 meses; ).']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"; )"');
  });

  it('detecta "p )"', () => {
    const res = checkTextIntegrity(['HR 0.73 (p ), una ganancia de vida']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"p )"');
  });

  it('detecta "de con"', () => {
    const res = checkTextIntegrity(['a 8 años de con tamoxifeno']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"de con"');
  });

  it('detecta "del de"', () => {
    const res = checkTextIntegrity(['más del de las pacientes que experimentaron caída']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"del de"');
  });

  it('detecta "el de"', () => {
    const res = checkTextIntegrity(['Diarrea grado 3 en el de los pacientes.']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"el de"');
  });

  it('detecta "mama años" (viñeta mutilada)', () => {
    const res = checkTextIntegrity(['Paciente de 52 años con cáncer de mama años en su 2.º ciclo']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"mama años"');
  });

  it('detecta número seguido de ". vs"', () => {
    const res = checkTextIntegrity(['supervivencia libre de enfermedad a 4 años 89. vs 89.8 %']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('número seguido de ". vs"');
  });

  it('detecta espacio antes de ")"', () => {
    const res = checkTextIntegrity(['iDFS a 7 años )']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('espacio antes de ")"');
  });

  it('detecta "vs ;"', () => {
    const res = checkTextIntegrity(['iDFS a 2 años vs ; con terapia endocrina']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"vs ;"');
  });

  it('detecta "; ;"', () => {
    const res = checkTextIntegrity(['HR 0.42; ; p < 0.001']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"; ;"');
  });

  it('detecta "; p )"', () => {
    const res = checkTextIntegrity(['HR 1.06; p ) y se asoció con mayor toxicidad']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"; p )"');
  });

  it('detecta "( ;"', () => {
    const res = checkTextIntegrity(['quimioterapia redujo el riesgo ( ; p = 0.27)']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"( ;"');
  });

  it('detecta "del ;"', () => {
    const res = checkTextIntegrity(['reducción absoluta del ;']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"del ;"');
  });

  it('detecta "diferencia ;"', () => {
    const res = checkTextIntegrity(['con una diferencia ; en la tasa de pCR']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"diferencia ;"');
  });

  it('detecta "la meses"', () => {
    const res = checkTextIntegrity(['la meses vs 3.2 meses']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"la meses"');
  });

  it('detecta "% vs )"', () => {
    const res = checkTextIntegrity(['tasa de respuesta del 68.0 % vs )']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"% vs )"');
  });

  it('detecta "p = ="', () => {
    const res = checkTextIntegrity(['supervivencia global (p = = 0.0037)']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"p = ="');
  });

  it('detecta "del en el" (cifra eliminada entre preposiciones)', () => {
    const res = checkTextIntegrity(['una reducción del en el riesgo de muerte']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"del en el"');
  });

  it('detecta "de un en"', () => {
    const res = checkTextIntegrity(['con una diferencia de un en la tasa de eventos']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"de un en"');
  });

  it('detecta "en un de"', () => {
    const res = checkTextIntegrity(['prolongación observada en un de seguimiento']);
    expect(res.passed).toBe(false);
    expect(res.failures[0]).toContain('"en un de"');
  });

  it('pasa en texto clínico íntegro, limpio y con puntuación correcta', () => {
    const res = checkTextIntegrity([
      'En el ensayo BCIRG-006, la SLE a 5 años fue del 81 % con TCH, 84 % con AC-TH y 75 % con AC-T (p < 0.001).',
      'Paciente de 52 años con cáncer de mama triple negativo estadio IIIA (cT2 cN1 M0).',
      'Diarrea grado 3 en el 10 % de los pacientes tratados con abemaciclib.',
      'Supervivencia global mediana de 23.0 meses frente a 16.1 meses (HR 0.73; IC 95 % 0.55–0.95; p = 0.0093).'
    ]);
    expect(res.passed).toBe(true);
    expect(res.failures).toHaveLength(0);
  });
});
