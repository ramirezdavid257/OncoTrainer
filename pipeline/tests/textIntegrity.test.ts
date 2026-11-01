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

  describe('Auditoría v3 - 8 textos rotos reales de la Sección A (deben fallar)', () => {
    it('1. Falla en DESTINY-Breast12 b623ec94 ("del .")', () => {
      const text = 'A 12 meses, la tasa de PFS en la cohorte con metástasis cerebrales fue del 61.6 % (IC 95 % 54.9–67.6), con una tasa de respuesta objetiva intracraneal del en metástasis activas y tasa de control intracraneal del . La PFS en pacientes sin metástasis cerebrales fue del .';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('2. Falla en EMBRACA 0ec9828f ("el .")', () => {
      const text = 'La mediana de PFS fue significativamente superior con talazoparib (8.6 meses vs 5.6 meses con quimioterapia; HR 0.54; IC 95 % 0.41–0.71; p < 0.001). Tasa de respuesta objetiva del 62.6 % vs 27.2 %. Anemia grado 3 en el .';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('3. Falla en EMBER-3 4f71df94 ("(; p < 0.001)")', () => {
      const text = 'Imlunestrant demostró una prolongación estadísticamente significativa de la PFS frente a la terapia endocrina estándar en pacientes con mutaciones en ESR1 (; p < 0.001) y un perfil de tolerabilidad oral favorable sin bradicardia ni toxicidad visual limitante.';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('4. Falla en BIG 1-98 a8299933 ("en un frente a tamoxifeno")', () => {
      const text = 'Letrozol redujo significativamente el riesgo de eventos de DFS en un frente a tamoxifeno (HR 0.81; IC 95 % 0.70–0.93; p = 0.003)';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('5. Falla en BIG 1-98 a8299933 segundo fragmento ("reduciendo en un el riesgo")', () => {
      const text = 'Letrozol demostró beneficio clínico reduciendo en un el riesgo de recurrencia a distancia.';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('6. Falla en ATLAS ffdc121d ("reducción del en la tasa")', () => {
      const text = 'En pacientes con receptores de estrógeno positivos, continuar tamoxifeno a 10 años redujo significativamente la recurrencia (HR 0.84; p = 0.002) y la mortalidad por cáncer de mama a partir del año 10 (reducción del en la tasa de mortalidad).';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('7. Falla en Caso RxPONDER 98f19ece ("reducción del en metástasis")', () => {
      const text = 'En el ensayo RxPONDER (Kalinsky et al.), las mujeres premenopáusicas con 1 a 3 ganglios positivos y Recurrence Score de 0 a 25 que recibieron quimioterapia adyuvante más terapia endocrina presentaron una reducción del 40 % en el riesgo de recurrencia invasiva (HR 0.60; IC 95 % 0.43–0.83; p = 0.002) y una reducción del en metástasis a distancia frente a terapia endocrina sola, demostrando una clara divergencia biológica respecto a las pacientes posmenopáusicas.';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });

    it('8. Falla en Caso BrighTNess 3eca99be ("del frente al", "del al.")', () => {
      const text = 'En pacientes con cáncer de mama triple negativo en estadio II-III donde no se dispone de pembrolizumab, la incorporación de carboplatino a la quimioterapia neoadyuvante basada en taxanos y antraciclinas incrementa notablemente la pCR. En el ensayo BrighTNess, la adición de carboplatino a paclitaxel logró una pCR del frente al con paclitaxel solo. En CALGB 40603, el agregado de carboplatino aumentó la pCR en mama y axila del al.';
      const res = checkTextIntegrity([text]);
      expect(res.passed).toBe(false);
    });
  });

  describe('Auditoría v3 - 10 frases legítimas documentadas (deben pasar)', () => {
    it('1. Pasa con "en el que" como cláusula de relativo legítima', () => {
      const res = checkTextIntegrity(['Ensayo clínico aleatorizado de fase III en el que se evaluó la adición de pertuzumab a la quimioterapia neoadyuvante.']);
      expect(res.passed).toBe(true);
    });

    it('2. Pasa con "de la" en contexto anatómico o de guías', () => {
      const res = checkTextIntegrity(['Reducción significativa de la mortalidad por cáncer de mama invasivo en mujeres posmenopáusicas.']);
      expect(res.passed).toBe(true);
    });

    it('3. Pasa con títulos truncados con puntos suspensivos ("el ...")', () => {
      const res = checkTextIntegrity(['| 15 | `c53b0c10` | Tier 3 | ¿Cuál es el principio terapéutico respaldado por el ... | GBG 26 |']);
      expect(res.passed).toBe(true);
    });

    it('4. Pasa con títulos truncados con puntos suspensivos ("del ...")', () => {
      const res = checkTextIntegrity(['| 18 | `7f93f383` | ¿Cuáles fueron los endpoints primarios y secundarios del ... | NSABP B-31 |']);
      expect(res.passed).toBe(true);
    });

    it('5. Pasa con opción enumerada "opción a)"', () => {
      const res = checkTextIntegrity(['La conducta correcta corresponde a la opción a) del protocolo clínico institucional.']);
      expect(res.passed).toBe(true);
    });

    it('6. Pasa con "et al." en citación de autores', () => {
      const res = checkTextIntegrity(['Según los datos reportados por Slamon et al. en el seguimiento a 10 años.']);
      expect(res.passed).toBe(true);
    });

    it('7. Pasa con "frente a" con cifras clínicas correctas', () => {
      const res = checkTextIntegrity(['La tasa de respuesta objetiva fue del 62.6 % frente a 27.2 % con quimioterapia estándar.']);
      expect(res.passed).toBe(true);
    });

    it('8. Pasa con "del" seguido de cifra estadística válida', () => {
      const res = checkTextIntegrity(['La tasa de respuesta patológica completa fue del 61.6 % en el brazo experimental.']);
      expect(res.passed).toBe(true);
    });

    it('9. Pasa con "en un" seguido de porcentaje', () => {
      const res = checkTextIntegrity(['Se redujo el riesgo de progresión o muerte en un 46 % con el inhibidor de tirosina quinasa.']);
      expect(res.passed).toBe(true);
    });

    it('10. Pasa con frase compleja con múltiples preposiciones íntegras', () => {
      const res = checkTextIntegrity(['En pacientes con receptores hormonales positivos y ganglios afectados, la combinación de letrozol con abemaciclib prolongó la supervivencia libre de enfermedad.']);
      expect(res.passed).toBe(true);
    });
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
