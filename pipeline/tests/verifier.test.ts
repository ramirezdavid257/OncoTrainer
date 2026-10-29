import { describe, it, expect, vi } from 'vitest';
import { verifySingleQuestion, verifySingleTrial, verifyDraftAi } from '../src/verify/verifier';
import { CrossrefClient } from '../src/verify/clients/crossrefClient';
import { PubMedClient } from '../src/verify/clients/pubmedClient';
import { SupabaseClient } from '@supabase/supabase-js';

describe('F3.3 - Verificador Automático (pipeline verify)', () => {
  const KATHERINE_DOI = '10.1056/NEJMoa1814017';
  const KATHERINE_TITLE = 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer';
  const KATHERINE_ABSTRACT =
    'Among patients with HER2-positive early breast cancer who had residual invasive disease after neoadjuvant therapy, ' +
    'the risk of recurrence of invasive breast cancer or death was 50% lower with adjuvant T-DM1 than with trastuzumab alone. ' +
    'The hazard ratio for invasive disease or death was 0.50 (95% confidence interval, 0.39 to 0.64; P<0.001). ' +
    'At 3 years, 88.3% of patients in the T-DM1 group and 77.0% in the trastuzumab group were free of invasive disease.';

  function createMockSupabase(options: {
    siblingQuestions?: Array<{ id: string; stem: string }>;
    linkedTrials?: Array<{ trial_id: string; trials: { doi: string; title: string } }>;
    registeredTrials?: Array<{ id: string; doi: string }>;
    publishedDrugsCount?: number;
  } = {}): SupabaseClient {
    return {
      from: vi.fn((table: string) => {
        if (table === 'question_trials') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({
              data: options.linkedTrials || [
                {
                  trial_id: 'trial-1',
                  trials: { doi: KATHERINE_DOI, title: KATHERINE_TITLE }
                }
              ],
              error: null
            })
          };
        }
        if (table === 'trials') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockImplementation(() => {
              const registered = options.registeredTrials ?? [{ id: 'trial-1', doi: KATHERINE_DOI }];
              return Promise.resolve({ data: registered[0] || null, error: null });
            }),
            update: vi.fn().mockReturnThis()
          };
        }
        if (table === 'drugs') {
          return {
            select: vi.fn().mockReturnValue({
              eq: vi.fn().mockResolvedValue({
                count: options.publishedDrugsCount ?? 0,
                data: []
              })
            })
          };
        }
        if (table === 'questions') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            neq: vi.fn().mockResolvedValue({
              data: options.siblingQuestions || [],
              error: null
            })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockResolvedValue({ data: null, error: null })
        };
      })
    } as unknown as SupabaseClient;
  }

  it('pasa todos los controles con DOI real, título coincidente y cifras exactas del abstract', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({
        exists: true,
        doi: KATHERINE_DOI,
        title: KATHERINE_TITLE
      })
    } as unknown as CrossrefClient;

    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        title: KATHERINE_TITLE,
        abstract: KATHERINE_ABSTRACT
      })
    } as unknown as PubMedClient;

    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-1',
      scenario_id: 'sc-1',
      tier: 1,
      stem: '¿Cuál es la conducta adyuvante en carcinoma de mama HER2+ residual en recursos óptimos [Tier 1]?',
      rationale: `En el ensayo KATHERINE (DOI: ${KATHERINE_DOI}), T-DM1 demostró HR 0.50 (IC 95%: 0.39-0.64; p < 0.001) a 3 años con tasa de 88.3 %.`,
      guideline_ref: 'NCCN 2024 / ESMO 2024',
      question_options: [
        { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Conducta estándar de guía.' },
        { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Inferior a T-DM1.' },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Inadecuado.' },
        { letter: 'D', body: 'Quimioterapia con antraciclinas', is_correct: false, explanation: 'Ya recibida.' },
        { letter: 'E', body: 'Radioterapia exclusiva', is_correct: false, explanation: 'Requiere terapia sistémica.' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    expect(res.blockFailures).toEqual([]);
    const doiExistsCheck = res.checks.find((c) => c.check_name === 'doi_exists');
    expect(doiExistsCheck?.passed).toBe(true);

    const titleCheck = res.checks.find((c) => c.check_name === 'doi_title_match');
    expect(titleCheck?.passed).toBe(true);

    const numbersCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
    expect(numbersCheck?.passed).toBe(true);
  });

  it('bloquea cuando el DOI citado no existe en Crossref (404)', async () => {
    const FAKE_DOI = '10.9999/nonexistent.trial.2026';
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({
        exists: false,
        doi: FAKE_DOI,
        error: 'DOI inexistente en Crossref (404)'
      })
    } as unknown as CrossrefClient;

    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: false, doi: FAKE_DOI })
    } as unknown as PubMedClient;

    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-fake-doi',
      scenario_id: 'sc-1',
      tier: 1,
      stem: 'Paciente con cáncer de mama HER2+ en recursos óptimos [Tier 1]. ¿Conducta?',
      rationale: `Sustentado en ensayo preliminar (DOI: ${FAKE_DOI}).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Opción A' },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Opción B' },
        { letter: 'C', body: 'Docetaxel', is_correct: false, explanation: 'Opción C' },
        { letter: 'D', body: 'Paclitaxel', is_correct: false, explanation: 'Opción D' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Opción E' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    expect(res.blockFailures.length).toBeGreaterThan(0);
    const doiCheck = res.checks.find((c) => c.check_name === 'doi_exists');
    expect(doiCheck?.passed).toBe(false);
    expect(doiCheck?.severity).toBe('block');
  });

  it('bloquea cuando el DOI corresponde a otro artículo (título mismatch < 0.85)', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({
        exists: true,
        doi: KATHERINE_DOI,
        title: 'Pembrolizumab plus Chemotherapy in Metastatic Non-Small-Cell Lung Cancer' // Artículo completamente ajeno
      })
    } as unknown as CrossrefClient;

    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: KATHERINE_DOI,
        pmid: '123456',
        abstract: 'Abstract de melanoma o pulmón.'
      })
    } as unknown as PubMedClient;

    // Supabase tiene registrado el ensayo como KATHERINE
    const mockSupabase = createMockSupabase({
      linkedTrials: [
        {
          trial_id: 'trial-1',
          trials: { doi: KATHERINE_DOI, title: KATHERINE_TITLE }
        }
      ]
    });

    const question = {
      id: 'q-title-mismatch',
      scenario_id: 'sc-1',
      tier: 1,
      stem: 'Paciente con cáncer de mama HER2+ en recursos óptimos [Tier 1]. ¿Conducta?',
      rationale: `Ensayo KATHERINE (DOI: ${KATHERINE_DOI}).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Opción A' },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Opción B' },
        { letter: 'C', body: 'Docetaxel', is_correct: false, explanation: 'Opción C' },
        { letter: 'D', body: 'Paclitaxel', is_correct: false, explanation: 'Opción D' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Opción E' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    expect(res.blockFailures.length).toBeGreaterThan(0);
    const titleCheck = res.checks.find((c) => c.check_name === 'doi_title_match');
    expect(titleCheck?.passed).toBe(false);
    expect(titleCheck?.severity).toBe('block');
  });

  it('bloquea cuando una cifra está alterada (HR 0,62 citado falsamente como 0,52)', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({
        exists: true,
        doi: KATHERINE_DOI,
        title: KATHERINE_TITLE
      })
    } as unknown as CrossrefClient;

    // Abstract real contiene 0.50 (o 0.62 en otro ensayo), pero la justificación cita 0.52 que no existe
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        title: KATHERINE_TITLE,
        abstract: KATHERINE_ABSTRACT
      })
    } as unknown as PubMedClient;

    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-altered-stat',
      scenario_id: 'sc-1',
      tier: 1,
      stem: 'Paciente con carcinoma de mama HER2+ residual en recursos óptimos [Tier 1]. ¿Conducta?',
      // Cita falsa alterada: HR 0.52 en vez de 0.50
      rationale: `En el ensayo KATHERINE (DOI: ${KATHERINE_DOI}), se reportó HR 0.52 (IC 95%: 0.39-0.64).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Opción A' },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Opción B' },
        { letter: 'C', body: 'Docetaxel', is_correct: false, explanation: 'Opción C' },
        { letter: 'D', body: 'Paclitaxel', is_correct: false, explanation: 'Opción D' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Opción E' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    expect(res.blockFailures.length).toBeGreaterThan(0);
    const numbersCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
    expect(numbersCheck?.passed).toBe(false);
    expect(numbersCheck?.severity).toBe('block');
    expect(JSON.stringify(numbersCheck?.detail)).toContain('0.52');
  });

  it('acepta formatos de IC 95% distintos pero equivalentes (guion, comas, espacios)', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;

    // Abstract usa formato: "95% confidence interval, 0.39 to 0.64"
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        title: KATHERINE_TITLE,
        abstract: 'The hazard ratio was 0.50 (95% confidence interval, 0.39 to 0.64).'
      })
    } as unknown as PubMedClient;

    const mockSupabase = createMockSupabase();

    // Rationale usa formato español: "IC 95%: 0,39 - 0,64"
    const question = {
      id: 'q-ic-format',
      scenario_id: 'sc-1',
      tier: 1,
      stem: 'Paciente con carcinoma de mama HER2+ en recursos óptimos [Tier 1]. ¿Conducta?',
      rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}), el HR fue 0.50 (IC 95%: 0,39 - 0,64).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Opción A' },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Opción B' },
        { letter: 'C', body: 'Docetaxel', is_correct: false, explanation: 'Opción C' },
        { letter: 'D', body: 'Paclitaxel', is_correct: false, explanation: 'Opción D' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Opción E' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    const numbersCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
    expect(numbersCheck?.passed).toBe(true);
  });

  it('bloquea cuando la respuesta correcta usa pertuzumab en Tier 3', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;

    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        abstract: 'Abstract básico.'
      })
    } as unknown as PubMedClient;

    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-pertuzumab-tier3',
      scenario_id: 'sc-1',
      tier: 3, // RECURSOS LIMITADOS / RESTRINGIDOS
      stem: 'Paciente con cáncer de mama HER2+ en contexto de recursos restringidos [Tier 3]. ¿Conducta?',
      rationale: `Referencia al estudio (DOI: ${KATHERINE_DOI}).`,
      question_options: [
        // Pertuzumab NO está disponible en Tier 3 según docs/TIERS.md
        { letter: 'A', body: 'Docetaxel + Trastuzumab + Pertuzumab', is_correct: true, explanation: 'Bloqueo dual HER2 con pertuzumab.' },
        { letter: 'B', body: 'Docetaxel + Trastuzumab', is_correct: false, explanation: 'Monobloqueo.' },
        { letter: 'C', body: 'Trastuzumab solo', is_correct: false, explanation: 'Monoterapia.' },
        { letter: 'D', body: 'Paclitaxel semanal', is_correct: false, explanation: 'Monoterapia.' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Inadecuado.' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    expect(res.blockFailures.length).toBeGreaterThan(0);
    const tierCheck = res.checks.find((c) => c.check_name === 'tier_drugs_available');
    expect(tierCheck?.passed).toBe(false);
    expect(tierCheck?.severity).toBe('block');
    expect(JSON.stringify(tierCheck?.detail)).toContain('Pertuzumab');
  });

  it('bloquea cuando la pregunta es un casi duplicado (similitud >= 0.85) de otra del escenario', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;

    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        abstract: 'Abstract básico.'
      })
    } as unknown as PubMedClient;

    // Existe una pregunta hermana casi idéntica en el mismo escenario
    const existingStem =
      '¿Cuál es la conducta adyuvante recomendada en una paciente con carcinoma de mama HER2+ y enfermedad residual en recursos óptimos [Tier 1]?';

    const mockSupabase = createMockSupabase({
      siblingQuestions: [
        { id: 'q-sibling-duplicate', stem: existingStem }
      ]
    });

    const question = {
      id: 'q-duplicate-candidate',
      scenario_id: 'sc-1',
      tier: 1,
      // Enunciado casi idéntico (similitud > 0.85)
      stem: '¿Cuál es la conducta adyuvante recomendada en una paciente con carcinoma de mama HER2+ y enfermedad residual invasiva en recursos óptimos [Tier 1]?',
      rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Opción A' },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Opción B' },
        { letter: 'C', body: 'Docetaxel', is_correct: false, explanation: 'Opción C' },
        { letter: 'D', body: 'Paclitaxel', is_correct: false, explanation: 'Opción D' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Opción E' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed,
      duplicateThreshold: 0.85
    });

    expect(res.blockFailures.length).toBeGreaterThan(0);
    const dupCheck = res.checks.find((c) => c.check_name === 'near_duplicate');
    expect(dupCheck?.passed).toBe(false);
    expect(dupCheck?.severity).toBe('block');
  });

  describe('Verificación de Ensayos Clínicos (trials)', () => {
    it('pasa todos los controles cuando el DOI existe en Crossref, el título coincide y PubMed devuelve abstract', async () => {
      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: KATHERINE_DOI,
          title: KATHERINE_TITLE
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: KATHERINE_DOI,
          pmid: '30516102',
          title: KATHERINE_TITLE,
          abstract: KATHERINE_ABSTRACT
        })
      } as unknown as PubMedClient;

      const mockSupabase = {
        from: vi.fn()
      } as unknown as SupabaseClient;

      const trial = {
        id: 'trial-kat-uuid',
        acronym: 'KATHERINE',
        title: KATHERINE_TITLE,
        year: 2019,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        hr: 0.5,
        ci_low: 0.39,
        ci_high: 0.64,
        ci_level: 95,
        p_value: '< 0.001',
        key_results: 'At 3 years, 88.3% of patients in the T-DM1 group and 77.0% in the trastuzumab group.'
      };

      const result = await verifySingleTrial(trial, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(result.blockFailures).toHaveLength(0);
      expect(result.abstractSnapshot).toBe(KATHERINE_ABSTRACT);
      expect(result.pmid).toBe('30516102');

      const doiCheck = result.checks.find((c) => c.check_name === 'doi_exists');
      const titleCheck = result.checks.find((c) => c.check_name === 'doi_title_match');
      const pubmedCheck = result.checks.find((c) => c.check_name === 'pubmed_match');
      const numbersCheck = result.checks.find((c) => c.check_name === 'numbers_match_abstract');

      expect(doiCheck?.passed).toBe(true);
      expect(titleCheck?.passed).toBe(true);
      expect(pubmedCheck?.passed).toBe(true);
      expect(numbersCheck?.passed).toBe(true);
      expect(numbersCheck?.severity).toBe('block');
    });

    it('bloquea un ensayo cuando una cifra estadística está alterada (ej. HR 0.99 en vez de 0.50 en abstract)', async () => {
      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: KATHERINE_DOI,
          title: KATHERINE_TITLE
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: KATHERINE_DOI,
          pmid: '30516102',
          title: KATHERINE_TITLE,
          abstract: KATHERINE_ABSTRACT
        })
      } as unknown as PubMedClient;

      const mockSupabase = {
        from: vi.fn()
      } as unknown as SupabaseClient;

      const trialWithAlteredStat = {
        id: 'trial-kat-altered',
        acronym: 'KATHERINE',
        title: KATHERINE_TITLE,
        year: 2019,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        hr: 0.99, // Cifra alterada (el abstract tiene 0.50)
        ci_low: 0.39,
        ci_high: 0.64,
        ci_level: 95,
        p_value: '< 0.001'
      };

      const result = await verifySingleTrial(trialWithAlteredStat, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(result.blockFailures.length).toBeGreaterThan(0);
      const numbersCheck = result.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numbersCheck?.passed).toBe(false);
      expect(numbersCheck?.severity).toBe('block');
      expect(result.blockFailures.some((f) => f.includes('0.99'))).toBe(true);
    });

    it('normaliza títulos de Crossref con etiquetas HTML (ej. <i>Trastuzumab Emtansine</i>) superando el umbral de similitud', async () => {
      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: KATHERINE_DOI,
          title: '<i>Trastuzumab Emtansine</i> for Residual Invasive HER2-Positive Breast Cancer'
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: KATHERINE_DOI,
          pmid: '30516102',
          abstract: KATHERINE_ABSTRACT
        })
      } as unknown as PubMedClient;

      const mockSupabase = {
        from: vi.fn()
      } as unknown as SupabaseClient;

      const trial = {
        id: 'trial-kat-uuid',
        acronym: 'KATHERINE',
        title: KATHERINE_TITLE,
        year: 2019,
        doi: KATHERINE_DOI,
        pmid: '30516102',
        hr: 0.50,
        ci_low: 0.39,
        ci_high: 0.64
      };

      const result = await verifySingleTrial(trial, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      const titleCheck = result.checks.find((c) => c.check_name === 'doi_title_match');
      expect(titleCheck?.passed).toBe(true);
      expect(titleCheck?.detail.similarity).toBeGreaterThanOrEqual(0.85);
    });

    it('falla con control block si el título oficial en Crossref difiere del registrado', async () => {
      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: KATHERINE_DOI,
          title: 'Another completely unrelated study title in colorectal oncology'
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: KATHERINE_DOI,
          pmid: '30516102',
          abstract: KATHERINE_ABSTRACT
        })
      } as unknown as PubMedClient;

      const mockSupabase = {
        from: vi.fn()
      } as unknown as SupabaseClient;

      const trial = {
        id: 'trial-kat-uuid',
        acronym: 'KATHERINE',
        title: KATHERINE_TITLE,
        year: 2019,
        doi: KATHERINE_DOI,
        pmid: '30516102'
      };

      const result = await verifySingleTrial(trial, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(result.blockFailures.length).toBeGreaterThan(0);
      const titleCheck = result.checks.find((c) => c.check_name === 'doi_title_match');
      expect(titleCheck?.passed).toBe(false);
      expect(titleCheck?.severity).toBe('block');
    });

    it('verifyDraftAi procesa ensayos en draft_ai y los actualiza a auto_verified con doi_verified = true', async () => {
      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: KATHERINE_DOI,
          title: KATHERINE_TITLE
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: KATHERINE_DOI,
          pmid: '30516102',
          abstract: KATHERINE_ABSTRACT
        })
      } as unknown as PubMedClient;

      const updatedTrialFields: Record<string, unknown> = {};
      const insertedReviewEvents: Array<Record<string, unknown>> = [];
      const insertedChecks: Array<Record<string, unknown>> = [];

      const mockSupabase = {
        from: vi.fn((table: string) => {
          if (table === 'trials') {
            return {
              select: vi.fn().mockReturnThis(),
              eq: vi.fn().mockReturnThis(),
              order: vi.fn().mockResolvedValue({
                data: [
                  {
                    id: 'trial-123',
                    acronym: 'KATHERINE',
                    title: KATHERINE_TITLE,
                    year: 2019,
                    phase: 'III',
                    doi: KATHERINE_DOI,
                    pmid: '30516102',
                    status: 'draft_ai',
                    version: 1
                  }
                ],
                error: null
              }),
              update: vi.fn((fields: Record<string, unknown>) => {
                Object.assign(updatedTrialFields, fields);
                return {
                  eq: vi.fn().mockResolvedValue({ data: null, error: null })
                };
              })
            };
          }
          if (table === 'questions') {
            return {
              select: vi.fn().mockReturnThis(),
              eq: vi.fn().mockReturnThis(),
              order: vi.fn().mockResolvedValue({ data: [], error: null })
            };
          }
          if (table === 'verification_checks') {
            return {
              insert: vi.fn((rows: Array<Record<string, unknown>>) => {
                insertedChecks.push(...rows);
                return Promise.resolve({ data: rows, error: null });
              })
            };
          }
          if (table === 'review_events') {
            return {
              insert: vi.fn((row: Record<string, unknown>) => {
                insertedReviewEvents.push(row);
                return Promise.resolve({ data: row, error: null });
              })
            };
          }
          return {
            select: vi.fn().mockReturnThis(),
            insert: vi.fn().mockResolvedValue({ data: null, error: null }),
            update: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({ data: null, error: null })
          };
        })
      } as unknown as SupabaseClient;

      const report = await verifyDraftAi({
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(report.totalProcessed).toBe(1);
      expect(report.autoVerified).toBe(1);
      expect(report.trialResults).toHaveLength(1);
      expect(report.trialResults?.[0].finalStatus).toBe('auto_verified');
      expect(updatedTrialFields.status).toBe('auto_verified');
      expect(updatedTrialFields.doi_verified).toBe(true);
      expect(updatedTrialFields.abstract_snapshot).toBe(KATHERINE_ABSTRACT);
      expect(insertedReviewEvents).toHaveLength(1);
      expect(insertedReviewEvents[0].to_status).toBe('auto_verified');
    });
  });

});
