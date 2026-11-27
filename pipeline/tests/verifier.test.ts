import { describe, it, expect, vi } from 'vitest';
import { verifySingleQuestion, verifySingleTrial, verifyDraftAi, verifySingleAlgorithmNode } from '../src/verify/verifier';
import {
  extractRationaleForDoi,
  verifyStatisticsInAbstract,
  buildTrialAliasMap,
  findTrialsMentionedInSentence,
  verifyTextEfficacySentenceBySentence,
  type CatalogTrialEntry
} from '../src/verify/utils/numbersExtractor';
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
            in: vi.fn().mockResolvedValue({ data: [], error: null }),
            neq: vi.fn().mockResolvedValue({
              data: options.siblingQuestions || [],
              error: null
            })
          };
        }
        if (table === 'generation_jobs') {
          return {
            select: vi.fn().mockReturnThis(),
            in: vi.fn().mockResolvedValue({ data: [], error: null })
          };
        }
        if (table === 'review_events') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            in: vi.fn().mockResolvedValue({ data: [], error: null }),
            insert: vi.fn().mockResolvedValue({ data: null, error: null })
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
      stem: '¿Cuál es la conducta adyuvante en carcinoma de mama HER2+ residual en contexto de recursos óptimos?',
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
        { letter: 'A', body: 'Docetaxel + Trastuzumab + Pertuzumab', is_correct: true, explanation: 'Bloqueo dual HER2 con pertuzumab.', drugs_used: ['docetaxel', 'trastuzumab', 'pertuzumab'] },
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

    it('soporta ensayos de un solo brazo (hr === null) verificando la tasa clave del endpoint e IC en el abstract sin exigir HR', async () => {
      const aptDoi = '10.1056/nejmoa1406281';
      const aptTitle = 'Adjuvant Paclitaxel and Trastuzumab for Node-Negative, HER2-Positive Breast Cancer';
      const aptAbstract =
        'We performed an uncontrolled, single-group, multicenter study in 406 patients. ' +
        'The 3-year rate of survival free from invasive disease was 98.7% (95% confidence interval [CI], 97.6 to 99.8).';

      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: aptDoi,
          title: aptTitle
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: aptDoi,
          pmid: '25564897',
          title: aptTitle,
          abstract: aptAbstract
        })
      } as unknown as PubMedClient;

      const mockSupabase = {
        from: vi.fn()
      } as unknown as SupabaseClient;

      const singleArmTrial = {
        id: 'trial-apt-uuid',
        acronym: 'APT',
        title: aptTitle,
        year: 2015,
        phase: 'II',
        n: 406,
        doi: aptDoi,
        pmid: '25564897',
        hr: null,
        ci_low: null,
        ci_high: null,
        ci_level: 95,
        p_value: null,
        key_results: 'iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8). Se observaron 2 recurrencias invasivas tempranas.',
        arms: [
          { label: 'Paclitaxel + Trastuzumab', description: 'Paclitaxel semanal con trastuzumab', is_control: false }
        ]
      };

      const result = await verifySingleTrial(singleArmTrial, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(result.blockFailures).toHaveLength(0);
      const numbersCheck = result.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numbersCheck?.passed).toBe(true);
      expect(numbersCheck?.severity).toBe('block');
      expect(numbersCheck?.detail.missingNumbers).toHaveLength(0);
    });

    it('permite HR sin IC en ensayo clínico (ci_low: null, ci_high: null) pasando numbers_match_abstract en lugar de inventar valores (ej. NSABP B-31)', async () => {
      const mockCrossref = {
        getWork: vi.fn().mockResolvedValue({
          exists: true,
          doi: '10.1056/nejmoa052122',
          title: 'Trastuzumab plus Adjuvant Chemotherapy for Operable HER2-Positive Breast Cancer'
        })
      } as unknown as CrossrefClient;

      const mockPubMed = {
        getArticleByDoi: vi.fn().mockResolvedValue({
          found: true,
          doi: '10.1056/nejmoa052122',
          pmid: '16236738',
          abstract:
            'By March 15, 2005, 394 events had been reported, triggering the first scheduled interim analysis. ' +
            'Of these, 133 were in the trastuzumab group and 261 in the control group (hazard ratio, 0.48; P<0.0001). ' +
            'The absolute difference in disease-free survival between the trastuzumab group and the control group was 12 percent at three years. ' +
            'Trastuzumab therapy was associated with a 33 percent reduction in the risk of death (P=0.015). ' +
            'The three-year cumulative incidence of class III or IV congestive heart failure or death from cardiac causes in the trastuzumab group was 4.1 percent in trial B-31 and 2.9 percent in trial N9831.'
        })
      } as unknown as PubMedClient;

      const mockSupabase = createMockSupabase();

      const trialSinIC = {
        id: 'trial-b31',
        acronym: 'NSABP B-31 / NCCTG N9831',
        title: 'Trastuzumab plus Adjuvant Chemotherapy for Operable HER2-Positive Breast Cancer',
        year: 2005,
        phase: 'III',
        n: 3351,
        population: 'Cáncer de mama HER2+ operado.',
        design: 'Análisis conjunto de dos ensayos fase III aleatorizados',
        primary_endpoint: 'Supervivencia libre de enfermedad (DFS)',
        hr: 0.48,
        ci_low: null, // Sin IC inventado
        ci_high: null,
        ci_level: 95,
        p_value: '< 0.0001',
        key_results: '394 eventos (133 vs 261, hazard ratio 0.48; P<0.0001). Diferencia absoluta en DFS a 3 años de 12 puntos porcentuales. Reducción del riesgo de muerte del 33 % (p = 0.015). Insuficiencia cardíaca clase III/IV o muerte cardíaca a 3 años: 4.1 % (B-31) y 2.9 % (N9831).',
        practice_change: 'AC seguido de paclitaxel con trastuzumab adyuvante',
        citation: 'N Engl J Med 2005; 353:1673-1684',
        doi: '10.1056/nejmoa052122',
        pmid: '16236738',
        arms: [
          { label: 'AC -> T + H', description: 'Trastuzumab concurrente', is_control: false },
          { label: 'AC -> T', description: 'Control sin trastuzumab', is_control: true }
        ]
      };

      const result = await verifySingleTrial(trialSinIC, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(result.blockFailures).toHaveLength(0);
      const numbersCheck = result.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numbersCheck?.passed).toBe(true);
      expect(numbersCheck?.severity).toBe('block');
      expect(numbersCheck?.detail.missingNumbers).toHaveLength(0);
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
      expect(updatedTrialFields.status).not.toBe('published');
      expect(updatedTrialFields.doi_verified).toBe(true);
      expect(updatedTrialFields.abstract_snapshot).toBe(KATHERINE_ABSTRACT);
      expect(insertedReviewEvents).toHaveLength(1);
      expect(insertedReviewEvents[0].to_status).toBe('auto_verified');
    });

    it('regla clínica nueva (Dr. Ramírez): los ensayos clínicos NUNCA se autopublican, siempre quedan en auto_verified', async () => {
      // Incluso con 100% de comprobaciones superadas con éxito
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

      let savedStatus: string | undefined;
      const mockSupabase = {
        from: vi.fn((table: string) => {
          if (table === 'trials') {
            return {
              select: vi.fn().mockReturnThis(),
              eq: vi.fn().mockReturnThis(),
              order: vi.fn().mockResolvedValue({
                data: [
                  {
                    id: 'trial-kat',
                    acronym: 'KATHERINE',
                    title: KATHERINE_TITLE,
                    doi: KATHERINE_DOI,
                    status: 'draft_ai',
                    version: 1
                  }
                ],
                error: null
              }),
              update: vi.fn((fields: { status?: string }) => {
                savedStatus = fields.status;
                return { eq: vi.fn().mockResolvedValue({ data: null, error: null }) };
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
          return {
            insert: vi.fn().mockResolvedValue({ data: null, error: null })
          };
        })
      } as unknown as SupabaseClient;

      const report = await verifyDraftAi({
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });

      expect(savedStatus).toBe('auto_verified');
      expect(savedStatus).not.toBe('published');
      expect(report.autoVerified).toBe(1);
    });
    it('pasa cuando la opción correcta usa fármaco autorizado en drugs_used aunque la explicación discuta pertuzumab', async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;
    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-tier3-drugsused-ok',
      scenario_id: 'sc-1',
      tier: 3,
      stem: "Paciente con cáncer de mama HER2+ en recursos restringidos [Tier 3]. ¿Conducta?",
      rationale: "En el estudio KATHERINE se evaluó el beneficio.",
      question_options: [
        {
          letter: 'A',
          body: "Trastuzumab adyuvante estándar",
          is_correct: true,
          explanation: "En Tier 3 no se dispone de pertuzumab ni T-DM1; trastuzumab es el estándar básico.",
          drugs_used: ['trastuzumab']
        },
        { letter: 'B', body: 'Pertuzumab', is_correct: false, explanation: 'No disponible.', drugs_used: ['pertuzumab'] },
        { letter: 'C', body: 'T-DM1', is_correct: false, explanation: 'No disponible.', drugs_used: ['t-dm1'] },
        { letter: 'D', body: 'Observación', is_correct: false, explanation: 'Inadecuado.', drugs_used: [] },
        { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Requiere sistémico.', drugs_used: [] }
      ]
    };

    const res = await verifySingleQuestion(question, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const tierCheck = res.checks.find((c) => c.check_name === "tier_drugs_available");
    expect(tierCheck?.passed).toBe(true);
    expect(tierCheck?.severity).toBe("block");
    expect(res.blockFailures).not.toContain(expect.stringContaining("pertuzumab"));
  });

  it("emite advertencia warn (no bloquea) cuando la opción correcta no incluye el campo drugs_used", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;
    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-tier3-no-drugsused',
      scenario_id: 'sc-1',
      tier: 3,
      stem: "Paciente con cáncer de mama HER2+ en recursos restringidos [Tier 3]. ¿Conducta?",
      rationale: "En el estudio KATHERINE se evaluó el beneficio.",
      question_options: [
        { letter: 'A', body: 'Trastuzumab', is_correct: true, explanation: 'Estándar.' },
        { letter: 'B', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.' },
        { letter: 'C', body: 'Paclitaxel', is_correct: false, explanation: 'Quimio.' },
        { letter: 'D', body: 'Ciclofosfamida', is_correct: false, explanation: 'Quimio.' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Inadecuado.' }
      ]
    };

    const res = await verifySingleQuestion(question, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const tierCheck = res.checks.find((c) => c.check_name === "tier_drugs_available");
    expect(tierCheck?.passed).toBe(true);
    expect(tierCheck?.severity).toBe("warn");
    expect(res.warnings).toHaveLength(1);
  });

  it("bloquea (severity: 'block') cuando la pieza es nueva (isNewPiece = true) y la opción correcta no incluye drugs_used", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;
    const mockSupabase = createMockSupabase();

    const question = {
      id: 'q-tier3-new-no-drugsused',
      scenario_id: 'sc-1',
      tier: 3,
      stem: "Paciente con cáncer de mama HER2+ en recursos restringidos [Tier 3]. ¿Conducta?",
      rationale: "En el estudio KATHERINE se evaluó el beneficio.",
      question_options: [
        { letter: 'A', body: 'Trastuzumab', is_correct: true, explanation: 'Estándar.' },
        { letter: 'B', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.' },
        { letter: 'C', body: 'Paclitaxel', is_correct: false, explanation: 'Quimio.' },
        { letter: 'D', body: 'Ciclofosfamida', is_correct: false, explanation: 'Quimio.' },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Inadecuado.' }
      ]
    };

    const res = await verifySingleQuestion(question, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed,
      isNewPiece: true
    });
    const tierCheck = res.checks.find((c) => c.check_name === "tier_drugs_available");
    expect(tierCheck?.passed).toBe(false);
    expect(tierCheck?.severity).toBe("block");
    expect(res.blockFailures.some((f) => f.includes("drugs_used"))).toBe(true);
  });

  it("near_duplicate: dos casos clínicos independientes con viñetas distintas pero misma pregunta de decisión NO disparan bloqueo", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;

    const commonStem = "¿Cuál es la conducta adyuvante más adecuada?";
    const vignette1 = "Mujer posmenopáusica de 63 años operada de entrada por carcinoma de 1,5 cm pT1c pN0. RE 90 %, RP 60 %. Recibirá radioterapia. Contexto: recursos óptimos [Tier 1].";
    const vignette2 = "Mujer de 44 años con carcinoma cT2 cN1 tras neoadyuvancia con AC-TH y mastectomía con respuesta patológica completa ypT0 ypN0. Contexto: recursos limitados [Tier 3].";

    const mockSupabase = createMockSupabase({
      siblingQuestions: [
        {
          id: 'q-case-1',
          stem: commonStem,
          vignette: vignette1,
          status: 'auto_verified'
        } as { id: string; stem: string; vignette: string; status: string }
      ]
    });

    const question2 = {
      id: 'q-case-2',
      scenario_id: 'sc-1',
      tier: 3,
      stem: commonStem,
      vignette: vignette2,
      rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}).`,
      question_options: [
        { letter: 'A', body: 'Trastuzumab', is_correct: true, explanation: 'Estándar.', drugs_used: ['trastuzumab'] },
        { letter: 'B', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.', drugs_used: ['docetaxel'] },
        { letter: 'C', body: 'Paclitaxel', is_correct: false, explanation: 'Quimio.', drugs_used: ['paclitaxel'] },
        { letter: 'D', body: 'Ciclofosfamida', is_correct: false, explanation: 'Quimio.', drugs_used: ['ciclofosfamida'] },
        { letter: 'E', body: 'Observación', is_correct: false, explanation: 'Inadecuado.', drugs_used: [] }
      ]
    };

    const res = await verifySingleQuestion(question2, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const dupCheck = res.checks.find((c) => c.check_name === "near_duplicate");
    expect(dupCheck?.passed).toBe(true);
  });

  it("near_duplicate: una regeneración casi idéntica a su predecesora en superseded/reemplazada NO dispara bloqueo", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;

    const commonStem = "¿Cuál es la conducta adyuvante recomendada en carcinoma de mama HER2+ en recursos óptimos [Tier 1]?";

    // Predecesora con status: superseded y nota de reemplazo
    const mockSupabase = createMockSupabase({
      siblingQuestions: [
        {
          id: 'q-predecessor-v1',
          stem: commonStem,
          status: 'superseded',
          review_note: 'Sustituida por regeneración (q-v2-regen): error en cifras'
        } as { id: string; stem: string; status: string; review_note: string }
      ]
    });

    const questionV2 = {
      id: 'q-v2-regen',
      scenario_id: 'sc-1',
      tier: 1,
      stem: commonStem,
      rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Estándar.', drugs_used: ['t-dm1'] },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Inferior.', drugs_used: ['trastuzumab'] },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Malo.', drugs_used: [] },
        { letter: 'D', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.', drugs_used: ['docetaxel'] },
        { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Local.', drugs_used: [] }
      ]
    };

    const res = await verifySingleQuestion(questionV2, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const dupCheck = res.checks.find((c) => c.check_name === "near_duplicate");
    expect(dupCheck?.passed).toBe(true);
  });

  it("numbers_match_abstract falla con control block cuando una cifra ('0.48') aparece en otro contexto del abstract", async () => {
    const TRIAL_DOI = "10.1056/nejmoa052122";
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: TRIAL_DOI, title: "NSABP Trial" })
    } as unknown as CrossrefClient;

    // Abstract donde "0.48" aparece en el contexto de prevalencia de fondo y no en los resultados del HR
    const abstractConCifraEnOtroContexto =
      "Background: Gastric adenocarcinoma incidence is 0.48 per 100,000 in this population. " +
      "Methods: A total of 2043 patients with HER2-positive operative breast cancer were randomized. " +
      "Results: Disease-free survival was improved with trastuzumab (HR 0.67; 95% CI, 0.55 to 0.81; P=0.001). " +
      "Conclusion: Trastuzumab combined with chemotherapy provides clear clinical benefit.";

    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({
        found: true,
        doi: TRIAL_DOI,
        pmid: "16237213",
        title: "NSABP Trial",
        abstract: abstractConCifraEnOtroContexto
      })
    } as unknown as PubMedClient;

    const mockSupabase = createMockSupabase();

    // Ensayo que cita falsamente HR 0.48 con IC 0.39 a 0.59 (0.48 está en el texto pero como prevalencia, no como HR con ese IC)
    const trialConCifraDispersa = {
      id: 'trial-nsabp-fake',
      acronym: "NSABP B-31",
      title: "NSABP Trial",
      doi: TRIAL_DOI,
      ci_level: 95,
      hr: 0.48,
      ci_low: 0.39,
      ci_high: 0.59,
      p_value: "< 0.0001"
    };

    const res = await verifySingleTrial(trialConCifraDispersa, {
      client: mockSupabase,
      crossrefClient: mockCrossref,
      pubmedClient: mockPubMed
    });

    const numCheck = res.checks.find((c) => c.check_name === "numbers_match_abstract");
    expect(numCheck?.passed).toBe(false);
    expect(numCheck?.severity).toBe("block");
    expect(res.blockFailures[0]).toContain("no coexisten en la misma oración o ventana de texto");
  });

  it("answer_position_balance: falla con severidad block cuando el lote/escenario concentra más del 40% en una misma letra", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;

    // Supabase con 4 preguntas hermanas cuyas opciones correctas son todas 'A'
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mockSupabase: any = {
      from: vi.fn((table: string) => {
        if (table === 'questions') {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mockQuery: any = {
            eq: vi.fn().mockImplementation(() => mockQuery),
            neq: vi.fn().mockImplementation(() => mockQuery),
            in: vi.fn().mockImplementation(() => mockQuery),
            not: vi.fn().mockImplementation(() => mockQuery),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            then: (resolve: any) =>
              resolve({
                data: [
                  { id: 'q-1', question_options: [{ letter: 'A', is_correct: true }] },
                  { id: 'q-2', question_options: [{ letter: 'A', is_correct: true }] },
                  { id: 'q-3', question_options: [{ letter: 'A', is_correct: true }] },
                  { id: 'q-4', question_options: [{ letter: 'A', is_correct: true }] }
                ],
                error: null
              })
          };
          return {
            select: vi.fn().mockReturnValue(mockQuery)
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          maybeSingle: vi.fn().mockResolvedValue({ data: null })
        };
      })
    };

    const question = {
      id: 'q-5',
      scenario_id: 'sc-1',
      tier: 1,
      stem: "Paciente con cáncer de mama HER2+ en contexto de acceso completo. ¿Conducta?",
      rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}).`,
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Estándar.', drugs_used: ['trastuzumab emtansina'] },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Control.', drugs_used: [] },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Malo.', drugs_used: [] },
        { letter: 'D', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.', drugs_used: [] },
        { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Local.', drugs_used: [] }
      ]
    };

    const res = await verifySingleQuestion(question, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const balanceCheck = res.checks.find((c) => c.check_name === 'answer_position_balance');
    expect(balanceCheck?.passed).toBe(false);
    expect(balanceCheck?.severity).toBe('block');
    expect(res.blockFailures.some((f) => f.includes('Desbalance de posición'))).toBe(true);
  });

  it("extractRationaleForDoi: asigna oraciones por acrónimo y DOI, aislando cifras de APT y APHINITY", () => {
    const rationale =
      "En APT (n = 406), pacientes con tumores HER2+ de hasta 3 cm y ganglios negativos tratadas con paclitaxel semanal y trastuzumab tuvieron una iDFS a 3 años de 98.7 % (IC 95 % 97.6 a 99.8). En la cohorte con ganglios negativos de APHINITY, pertuzumab no mejoró la iDFS (HR 1.13; IC 95 % 0.68 a 1.86; P=0.64).";

    const aptDoi = "10.1056/NEJMoa1406281";
    const aphinityDoi = "10.1056/NEJMoa1703643";
    const trials = [
      { doi: aptDoi, acronym: "APT" },
      { doi: aphinityDoi, acronym: "APHINITY" }
    ];

    // Para APT: solo la oración de APT debe ser devuelta
    const aptRationale = extractRationaleForDoi(rationale, aptDoi, trials);
    expect(aptRationale).toContain("En APT (n = 406)");
    expect(aptRationale).toContain("98.7 %");
    expect(aptRationale).not.toContain("APHINITY");
    expect(aptRationale).not.toContain("1.13");

    // Para APHINITY: solo la oración de APHINITY debe ser devuelta
    const aphinityRationale = extractRationaleForDoi(rationale, aphinityDoi, trials);
    expect(aphinityRationale).toContain("APHINITY");
    expect(aphinityRationale).toContain("1.13");
    expect(aphinityRationale).not.toContain("En APT");
    expect(aphinityRationale).not.toContain("98.7 %");

    // Oración neutra sin acrónimo: se conserva para ambos
    const withNeutral = rationale + " El tratamiento fue generalmente bien tolerado en ambos estudios.";
    const aptWithNeutral = extractRationaleForDoi(withNeutral, aptDoi, trials);
    expect(aptWithNeutral).toContain("bien tolerado");
    const aphinityWithNeutral = extractRationaleForDoi(withNeutral, aphinityDoi, trials);
    expect(aphinityWithNeutral).toContain("bien tolerado");
  });

  it("rationale_contains_doi: emite warn cuando la rationale o explicación contiene un DOI en el texto", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;
    const mockSupabase = createMockSupabase();

    const questionWithDoiInText = {
      id: 'q-doi-warn',
      scenario_id: 'sc-1',
      tier: 1,
      vignette: "Mujer de 50 años con cáncer de mama HER2+ evaluada para adyuvancia clínica en contexto de recursos óptimos.",
      stem: "Paciente con cáncer de mama HER2+ en contexto de recursos óptimos. ¿Conducta?",
      rationale: "En el ensayo (DOI 10.1056/NEJMoa1814017) se observó beneficio.",
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Estándar.', drugs_used: ['trastuzumab emtansina'] },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Control.', drugs_used: [] },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Malo.', drugs_used: [] },
        { letter: 'D', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.', drugs_used: [] },
        { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Local.', drugs_used: [] }
      ]
    };

    const res = await verifySingleQuestion(questionWithDoiInText, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const doiWarnCheck = res.checks.find((c) => c.check_name === 'rationale_contains_doi');
    expect(doiWarnCheck?.passed).toBe(false);
    expect(doiWarnCheck?.severity).toBe('warn');
    expect(res.warnings.some((w) => w.includes('contiene un DOI en el texto clínico'))).toBe(true);
    expect(res.blockFailures.length).toBe(0);
  });

  it("answer_position_balance: emite warn (no block) si alguna letra tiene 0 respuestas correctas en escenario con >= 10 preguntas", async () => {
    const mockCrossref = {
      getWork: vi.fn().mockResolvedValue({ exists: true, doi: KATHERINE_DOI, title: KATHERINE_TITLE })
    } as unknown as CrossrefClient;
    const mockPubMed = {
      getArticleByDoi: vi.fn().mockResolvedValue({ found: true, doi: KATHERINE_DOI, pmid: "30516102", abstract: "Abstract." })
    } as unknown as PubMedClient;

    // 10 preguntas hermanas: A tiene 4, B tiene 3, C tiene 2, D tiene 1, E tiene 0
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mockSupabase: any = {
      from: vi.fn((table: string) => {
        if (table === 'questions') {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const mockQuery: any = {
            eq: vi.fn().mockImplementation(() => mockQuery),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            then: (resolve: any) =>
              resolve({
                data: [
                  { id: 'q-1', question_options: [{ letter: 'A', is_correct: true }] },
                  { id: 'q-2', question_options: [{ letter: 'A', is_correct: true }] },
                  { id: 'q-3', question_options: [{ letter: 'A', is_correct: true }] },
                  { id: 'q-4', question_options: [{ letter: 'B', is_correct: true }] },
                  { id: 'q-5', question_options: [{ letter: 'B', is_correct: true }] },
                  { id: 'q-6', question_options: [{ letter: 'B', is_correct: true }] },
                  { id: 'q-7', question_options: [{ letter: 'C', is_correct: true }] },
                  { id: 'q-8', question_options: [{ letter: 'C', is_correct: true }] },
                  { id: 'q-9', question_options: [{ letter: 'D', is_correct: true }] }
                ],
                error: null
              })
          };
          return { select: vi.fn().mockReturnValue(mockQuery) };
        }
        if (table === 'question_trials') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({
              data: [{ trial_id: 'trial-1', trials: { doi: KATHERINE_DOI, title: KATHERINE_TITLE } }],
              error: null
            })
          };
        }
        if (table === 'trials') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            in: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({ data: { id: 'trial-1', doi: KATHERINE_DOI, acronym: 'KATHERINE' } }),
            update: vi.fn().mockReturnThis()
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          maybeSingle: vi.fn().mockResolvedValue({ data: null })
        };
      })
    };

    const question = {
      id: 'q-10',
      scenario_id: 'sc-1',
      tier: 1,
      vignette: "Mujer de 50 años con cáncer de mama HER2+ evaluada para adyuvancia clínica en contexto de recursos óptimos.",
      stem: "Paciente con cáncer de mama HER2+ en contexto de recursos óptimos. ¿Conducta?",
      rationale: "Rationale limpia sin DOI.",
      question_options: [
        { letter: 'A', body: 'T-DM1', is_correct: true, explanation: 'Estándar.', drugs_used: ['trastuzumab emtansina'] },
        { letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Control.', drugs_used: [] },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Malo.', drugs_used: [] },
        { letter: 'D', body: 'Docetaxel', is_correct: false, explanation: 'Quimio.', drugs_used: [] },
        { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Local.', drugs_used: [] }
      ]
    };

    const res = await verifySingleQuestion(question, { client: mockSupabase, crossrefClient: mockCrossref, pubmedClient: mockPubMed });
    const balanceCheck = res.checks.find((c) => c.check_name === 'answer_position_balance');
    expect(balanceCheck?.passed).toBe(false);
    expect(balanceCheck?.severity).toBe('warn');
    expect(res.warnings.some((w) => w.includes('Distribución de opciones'))).toBe(true);
    expect(res.blockFailures.length).toBe(0);
  });

  describe("numbers_match_abstract: verificación de cifras clínicas reales (Requisito 1.2)", () => {
    const B31_ABSTRACT = `We present the combined results of two trials that compared adjuvant chemotherapy with or without concurrent trastuzumab in women with surgically removed HER2-positive breast cancer. The National Surgical Adjuvant Breast and Bowel Project trial B-31 compared doxorubicin and cyclophosphamide followed by paclitaxel every 3 weeks (group 1) with the same regimen plus 52 weeks of trastuzumab beginning with the first dose of paclitaxel (group 2). By March 15, 2005, 394 events had been reported (hazard ratio, 0.48; P<0.0001). The absolute difference in disease-free survival was 12 percent at three years. Trastuzumab therapy was associated with a 33 percent reduction in the risk of death (P=0.015). The three-year cumulative incidence of class III or IV congestive heart failure or death from cardiac causes was 4.1 percent in trial B-31 and 2.9 percent in trial N9831.`;

    const PERSEPHONE_ABSTRACT = `The primary endpoint was disease-free survival, analysed by intention to treat, with a non-inferiority margin of 3% for 4-year disease-free survival. Between Oct 4, 2007, and July 31, 2015, 2045 patients were assigned to 12-month trastuzumab treatment and 2044 to 6-month treatment. 4-year disease-free survival was 89·4% in the 6-month group and 89·8% in the 12-month group (hazard ratio 1·07 [90% CI 0·93-1·24], non-inferiority p=0·011). 6-month trastuzumab treatment resulted in fewer patients reporting severe adverse events (373 [19%] of 1939 patients vs 459 [24%] of 1894 patients, p=0·0002) or stopping early because of cardiotoxicity (61 [3%] of 1939 patients vs 146 [8%] of 1894 patients, p<0·0001).`;

    const APHINITY_ABSTRACT = `In the trial population, 63% of the patients had node-positive disease. Disease recurrence occurred in 171 patients (7.1%) in the pertuzumab group and 210 patients (8.7%) in the placebo group (hazard ratio, 0.81; 95% confidence interval [CI], 0.66 to 1.00; P=0.045). In the cohort of patients with node-positive disease, the 3-year rate of invasive-disease-free survival was 92.0% in the pertuzumab group, as compared with 90.2% in the placebo group (hazard ratio for an invasive-disease event, 0.77; 95% CI, 0.62 to 0.96; P=0.02). In the cohort of patients with node-negative disease, hazard ratio was 1.13 (95% CI, 0.68 to 1.86; P=0.64).`;

    it("'HR 0.67' para B-31 debe dar block (el abstract dice reducción del 33 %, no da el HR de OS con dos decimales)", () => {
      const rationale = "Reducción en mortalidad con HR 0.67 respaldada por el análisis conjunto de B-31.";
      const res = verifyStatisticsInAbstract(rationale, B31_ABSTRACT);
      expect(res.passed).toBe(false);
      expect(res.missingNumbers.some((m) => m.includes('0.67'))).toBe(true);
    });

    it("'4 % vs 8 %' para PERSEPHONE debe dar block (el abstract dice '61 [3%] ... vs 146 [8%]')", () => {
      const text = "Menor cardiotoxicidad severa con 6 meses (4 % vs 8 %; p < 0.0001).";
      const res = verifyStatisticsInAbstract(text, PERSEPHONE_ABSTRACT);
      expect(res.passed).toBe(false);
      expect(res.missingNumbers.some((m) => m.includes('4'))).toBe(true);
    });

    it("'p = 0.019' para APHINITY debe dar block (el abstract dice P=0.02 para el subgrupo N+)", () => {
      const text = "En el subgrupo con ganglios positivos el HR fue 0.77 (IC 95 % 0.62–0.96; p = 0.019).";
      const res = verifyStatisticsInAbstract(text, APHINITY_ABSTRACT);
      expect(res.passed).toBe(false);
      expect(res.missingNumbers.some((m) => m.includes('0.019'))).toBe(true);
    });

    it("'3 % vs 8 %' para PERSEPHONE debe pasar", () => {
      const text = "Suspensión temprana por cardiotoxicidad 3 % vs 8 % (p < 0.0001).";
      const res = verifyStatisticsInAbstract(text, PERSEPHONE_ABSTRACT);
      expect(res.passed).toBe(true);
      expect(res.missingNumbers.length).toBe(0);
    });

    const OLYMPIA_ABSTRACT = `Poly(adenosine diphosphate-ribose) polymerase inhibitors target cancers with defects in homologous recombination repair by synthetic lethality. We conducted a phase 3, double-blind, randomized trial involving patients with HER2-negative early breast cancer with BRCA1 or BRCA2 germline pathogenic variants. A total of 1836 patients underwent randomization. At a prespecified event-driven interim analysis with a median follow-up of 2.5 years, the 3-year invasive disease-free survival was 85.9% in the olaparib group and 77.1% in the placebo group (difference, 8.8 percentage points; 95% confidence interval [CI], 4.5 to 13.0; hazard ratio for invasive disease or death, 0.58; 99.5% CI, 0.41 to 0.82; P<0.001). The 3-year distant disease-free survival was 87.5% in the olaparib group and 80.4% in the placebo group (difference, 7.1 percentage points; 95% CI, 3.0 to 11.1; hazard ratio for distant disease or death, 0.57; 99.5% CI, 0.39 to 0.83; P<0.001). Olaparib was associated with fewer deaths than placebo (59 and 86, respectively) (hazard ratio, 0.68; 99% CI, 0.44 to 1.05; P = 0.02); however, the between-group difference was not significant at an interim-analysis boundary of a P value of less than 0.01.`;

    it("OlympiA OS 'HR 0.68; IC 95 % 0.47–0.97' debe dar block (cifras de Geyer 2022, ausentes en NEJM 2021)", () => {
      const text = "Reducción en mortalidad global con olaparib (HR 0.68; IC 95 % 0.47–0.97; p = 0.009).";
      const res = verifyStatisticsInAbstract(text, OLYMPIA_ABSTRACT, 95);
      expect(res.passed).toBe(false);
      expect(res.missingNumbers.length).toBeGreaterThan(0);
    });

    it("OlympiA OS 'HR 0.68; IC 99 % 0.44–1.05; p = 0.02' debe pasar (cifras literales del abstract citado)", () => {
      const text = "Olaparib se asoció con menos muertes (HR 0.68; IC 99 % 0.44–1.05; p = 0.02; no significativa en el interino).";
      const res = verifyStatisticsInAbstract(text, OLYMPIA_ABSTRACT, 99);
      expect(res.passed).toBe(true);
      expect(res.missingNumbers).toHaveLength(0);
    });

    it("Derivada exacta permitida: resta de porcentajes 'diferencia de 8.8 puntos porcentuales' (85.9 % - 77.1 %) debe pasar", () => {
      const text = "iDFS a 3 años 85.9 % vs 77.1 % con una diferencia absoluta de 8.8 puntos porcentuales.";
      const res = verifyStatisticsInAbstract(text, OLYMPIA_ABSTRACT, 95);
      expect(res.passed).toBe(true);
      expect(res.missingNumbers).toHaveLength(0);
    });

    it("Derivada exacta permitida: reducción relativa del riesgo (1 - HR) * 100 de HR 0.58 -> 42 % debe pasar", () => {
      const text = "Olaparib produjo una reducción del 42 % en el riesgo de recurrencia invasiva o muerte.";
      const res = verifyStatisticsInAbstract(text, OLYMPIA_ABSTRACT, 95);
      expect(res.passed).toBe(true);
      expect(res.missingNumbers).toHaveLength(0);
    });

    it("Excepciones clínicas: dosis (300 mg bid) y datos de viñeta (52 años, FEVI 55 %) no deben marcarse como falta", () => {
      const text = "Paciente de 52 años con FEVI 55 % tratada con olaparib 300 mg bid tras quimioterapia.";
      const vignette = "Paciente de 52 años con FEVI 55 % que completó quimioterapia adyuvante.";
      const res = verifyStatisticsInAbstract(text, OLYMPIA_ABSTRACT, 95, undefined, vignette);
      expect(res.passed).toBe(true);
      expect(res.missingNumbers).toHaveLength(0);
    });
  });

  describe('explanation_polarity check', () => {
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

    const baseQuestion = {
      id: 'q-polarity-test',
      scenario_id: 'sc-1',
      tier: 1,
      stem: '¿Cuál es la conducta adyuvante en carcinoma de mama HER2+ residual en recursos óptimos [Tier 1]?',
      rationale: `En el ensayo KATHERINE (DOI: ${KATHERINE_DOI}), T-DM1 demostró HR 0.50 (IC 95%: 0.39-0.64; p < 0.001) a 3 años con tasa de 88.3 %.`,
      guideline_ref: 'NCCN 2024 / ESMO 2024',
      question_options: [
        { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Correcta. Conducta estándar según KATHERINE.' },
        { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta. Inferior a T-DM1 en residual.' },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta. Inadecuado.' },
        { letter: 'D', body: 'Quimioterapia con antraciclinas', is_correct: false, explanation: 'Incorrecta. Ya recibida.' },
        { letter: 'E', body: 'Radioterapia exclusiva', is_correct: false, explanation: 'Incorrecta. Requiere terapia sistémica.' }
      ]
    };

    it('pregunta válida con polaridad correcta -> pasa explanation_polarity', async () => {
      const res = await verifySingleQuestion(baseQuestion, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });
      const polCheck = res.checks.find((c) => c.check_name === 'explanation_polarity');
      expect(polCheck?.passed).toBe(true);
    });

    it('opción correcta con "Incorrecta..." -> falla explanation_polarity (block)', async () => {
      const q = {
        ...baseQuestion,
        question_options: [
          { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Incorrecta. Conducta estándar.' },
          { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta. Inferior a T-DM1.' },
          { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta. Inadecuado.' },
          { letter: 'D', body: 'Quimioterapia con antraciclinas', is_correct: false, explanation: 'Incorrecta. Ya recibida.' },
          { letter: 'E', body: 'Radioterapia exclusiva', is_correct: false, explanation: 'Incorrecta. Requiere terapia sistémica.' }
        ]
      };
      const res = await verifySingleQuestion(q, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });
      const polCheck = res.checks.find((c) => c.check_name === 'explanation_polarity');
      expect(polCheck?.passed).toBe(false);
      expect(res.blockFailures.some((b) => b.includes('Polaridad de explicación inválida'))).toBe(true);
    });

    it('distractor con "Correcta..." -> falla explanation_polarity (block)', async () => {
      const q = {
        ...baseQuestion,
        question_options: [
          { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Correcta. Estándar de guía.' },
          { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Correcta. Inferior pero posible.' },
          { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta. Inadecuado.' },
          { letter: 'D', body: 'Quimioterapia con antraciclinas', is_correct: false, explanation: 'Incorrecta. Ya recibida.' },
          { letter: 'E', body: 'Radioterapia exclusiva', is_correct: false, explanation: 'Incorrecta. Requiere terapia sistémica.' }
        ]
      };
      const res = await verifySingleQuestion(q, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });
      const polCheck = res.checks.find((c) => c.check_name === 'explanation_polarity');
      expect(polCheck?.passed).toBe(false);
      expect(res.blockFailures.some((b) => b.includes('Polaridad de explicación inválida'))).toBe(true);
    });

    it('pregunta con 2 correctas -> falla explanation_polarity y one_correct_four_distractors', async () => {
      const q = {
        ...baseQuestion,
        question_options: [
          { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Correcta. Estándar de guía.' },
          { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: true, explanation: 'Correcta. Segunda opción.' },
          { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta. Inadecuado.' },
          { letter: 'D', body: 'Quimioterapia con antraciclinas', is_correct: false, explanation: 'Incorrecta. Ya recibida.' },
          { letter: 'E', body: 'Radioterapia exclusiva', is_correct: false, explanation: 'Incorrecta. Requiere terapia sistémica.' }
        ]
      };
      const res = await verifySingleQuestion(q, {
        client: mockSupabase,
        crossrefClient: mockCrossref,
        pubmedClient: mockPubMed
      });
      const polCheck = res.checks.find((c) => c.check_name === 'explanation_polarity');
      expect(polCheck?.passed).toBe(false);
      const strCheck = res.checks.find((c) => c.check_name === 'one_correct_four_distractors');
      expect(strCheck?.passed).toBe(false);
    });
  });


  describe('Auditoría Ola 2 Lote 1 - Nuevos controles y endurecimiento', () => {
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

    const baseCase = {
      id: 'q-audit-test',
      scenario_id: 'sc-1',
      tier: 1,
      vignette: 'Contexto: Recursos óptimos. Paciente de 52 años, premenopáusica, con carcinoma de mama ductal invasivo cT2 cN0 (RE 90 %, RP 80 %, HER2 0, Ki-67 15 %).',
      stem: '¿Cuál es la conducta adyuvante indicada con recursos óptimos?',
      rationale: 'En el ensayo KATHERINE, T-DM1 demostró HR 0.50 (IC 95%: 0.39-0.64; p < 0.001) a 3 años con tasa de 88.3 %.',
      guideline_ref: 'NCCN 2024 / ESMO 2024',
      question_options: [
        { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', is_correct: true, explanation: 'Correcta. Conducta estándar según KATHERINE.', drugs_used: ['trastuzumab emtansina'] },
        { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta. Inferior a T-DM1.', drugs_used: ['trastuzumab'] },
        { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta. Inadecuado.', drugs_used: [] },
        { letter: 'D', body: 'Quimioterapia con antraciclinas', is_correct: false, explanation: 'Incorrecta. Ya recibida.', drugs_used: ['doxorrubicina'] },
        { letter: 'E', body: 'Radioterapia exclusiva', is_correct: false, explanation: 'Incorrecta. Requiere sistémica.', drugs_used: [] }
      ]
    };

    describe('scenario_and_tier_in_stem: comparación de Tier del enunciado con campo tier', () => {
      it('pasa si el contexto nuevo (Recursos óptimos) coincide con tier 1', async () => {
        const res = await verifySingleQuestion(baseCase, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'scenario_and_tier_in_stem');
        expect(c?.passed).toBe(true);
      });

      it('pasa si el contexto nuevo (Recursos limitados) coincide con tier 3', async () => {
        const q = {
          ...baseCase,
          tier: 3,
          vignette: 'Contexto: Recursos limitados. Paciente de 52 años con carcinoma de mama...',
          stem: '¿Cuál es la conducta en recursos limitados?'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'scenario_and_tier_in_stem');
        expect(c?.passed).toBe(true);
      });

      it('falla si el enunciado usa nomenclatura previa (Acceso completo)', async () => {
        const q = {
          ...baseCase,
          tier: 1,
          vignette: 'Contexto: Acceso completo. Paciente de 52 años con carcinoma de mama...',
          stem: '¿Cuál es la conducta con acceso completo?'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'scenario_and_tier_in_stem');
        expect(c?.passed).toBe(false);
      });

      it('falla si el enunciado usa nomenclatura previa (Recursos limitados con pago parcial)', async () => {
        const q = {
          ...baseCase,
          tier: 1,
          vignette: 'Contexto: Recursos limitados con pago parcial. Paciente de 52 años con carcinoma de mama...',
          stem: '¿Cuál es la conducta?'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'scenario_and_tier_in_stem');
        expect(c?.passed).toBe(false);
      });

      it('falla si el enunciado declara Recursos limitados pero el campo es Tier 1', async () => {
        const q = {
          ...baseCase,
          tier: 1,
          vignette: 'Contexto: Recursos limitados. Paciente de 52 años con cáncer de mama...',
          stem: '¿Cuál es la conducta en recursos limitados?'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'scenario_and_tier_in_stem');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('declara contexto Recursos limitados (Tier 3) pero el campo tier de la pieza es Tier 1'))).toBe(true);
      });

      it('falla si el enunciado declara Recursos óptimos pero el campo es Tier 3', async () => {
        const q = {
          ...baseCase,
          tier: 3,
          vignette: 'Contexto: Recursos óptimos. Paciente de 52 años con cáncer de mama...',
          stem: '¿Cuál es la conducta en recursos óptimos?'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'scenario_and_tier_in_stem');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('declara contexto Recursos óptimos (Tier 1) pero el campo tier de la pieza es Tier 3'))).toBe(true);
      });
    });

    describe('no_legacy_tier_mentions: rechazo de nomenclatura obsoleta y términos prohibidos', () => {
      it('pasa cuando la pieza usa exclusivamente la nueva nomenclatura', async () => {
        const res = await verifySingleQuestion(baseCase, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(true);
      });

      it('bloquea la pieza si la viñeta incluye "Tier 1"', async () => {
        const q = {
          ...baseCase,
          vignette: 'Contexto: Recursos óptimos [Tier 1]. Paciente de 52 años con carcinoma de mama...'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('Se detectó mención obsoleta o prohibida'))).toBe(true);
      });

      it('bloquea la pieza si la justificación incluye "Tier 3"', async () => {
        const q = {
          ...baseCase,
          rationale: 'En Tier 3 esta combinación no está disponible.'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(false);
      });

      it('bloquea la pieza si una opción de respuesta incluye "Nivel 2"', async () => {
        const q = {
          ...baseCase,
          question_options: [
            { ...baseCase.question_options[0], explanation: 'Inviable en Nivel 2 hospitalario.' },
            ...baseCase.question_options.slice(1)
          ]
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(false);
      });

      it('bloquea la pieza si incluye "pago parcial"', async () => {
        const q = {
          ...baseCase,
          rationale: 'Esta opción requiere pago parcial de bolsillo.'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(false);
      });

      it('bloquea la pieza si incluye "acceso completo"', async () => {
        const q = {
          ...baseCase,
          vignette: 'Contexto: Acceso completo. Paciente de 52 años...'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(false);
      });

      it('bloquea la pieza si incluye la palabra "Tier" aislada', async () => {
        const q = {
          ...baseCase,
          rationale: 'Dependiendo del Tier del hospital, la conducta difiere.'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_legacy_tier_mentions');
        expect(c?.passed).toBe(false);
      });
    });

    describe('no_retired_tier_two: bloqueo de tier = 2 en contenido nuevo', () => {
      it('bloquea pieza nueva (isNewPiece = true) si tier = 2', async () => {
        const q = {
          ...baseCase,
          tier: 2
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed,
          isNewPiece: true
        });
        const c = res.checks.find((chk) => chk.check_name === 'no_retired_tier_two');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('Tier 2 ha sido retirado'))).toBe(true);
      });

      it('pasa pieza nueva (isNewPiece = true) si tier = 1 o tier = 3', async () => {
        const res1 = await verifySingleQuestion(baseCase, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed,
          isNewPiece: true
        });
        const c1 = res1.checks.find((chk) => chk.check_name === 'no_retired_tier_two');
        expect(c1?.passed).toBe(true);

        const q3 = {
          ...baseCase,
          tier: 3,
          vignette: 'Contexto: Recursos limitados. Paciente de 52 años con carcinoma de mama ductal...',
          stem: '¿Cuál es la conducta en recursos limitados?',
          question_options: [
            { letter: 'A', body: 'Trastuzumab adyuvante estándar', is_correct: true, explanation: 'Correcta. Trastuzumab biosimilar en limitados.', drugs_used: ['trastuzumab'] },
            ...baseCase.question_options.slice(1)
          ]
        };
        const res3 = await verifySingleQuestion(q3, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed,
          isNewPiece: true
        });
        const c3 = res3.checks.find((chk) => chk.check_name === 'no_retired_tier_two');
        expect(c3?.passed).toBe(true);
      });
    });

    describe('tier_drugs_available: aplicación de Regla 4 de TIERS.md con tabla de dos entornos', () => {
      it('falla en Recursos limitados (Tier 3) si prescribe un fármaco no listado en TIERS.md (ej. inavolisib, regla 4 = solo Recursos óptimos)', async () => {
        const q = {
          ...baseCase,
          tier: 3,
          vignette: 'Contexto: Recursos limitados. Paciente de 52 años con cáncer de mama...',
          stem: '¿Cuál es la conducta en recursos limitados?',
          question_options: [
            { letter: 'A', body: 'Inavolisib más fulvestrant', is_correct: true, explanation: 'Correcta. Esquema dirigido.', drugs_used: ['inavolisib', 'fulvestrant'] },
            { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['trastuzumab'] },
            { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] },
            { letter: 'D', body: 'Quimioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['paclitaxel'] },
            { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] }
          ]
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'tier_drugs_available');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('no figura en la tabla de docs/TIERS.md y, según la regla 4'))).toBe(true);
      });

      it('permite fármacos no clasificados si la pieza es Tier 1 (recursos óptimos)', async () => {
        const q = {
          ...baseCase,
          tier: 1,
          question_options: [
            { letter: 'A', body: 'Inavolisib más fulvestrant', is_correct: true, explanation: 'Correcta. Esquema óptimo.', drugs_used: ['inavolisib', 'fulvestrant'] },
            { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['trastuzumab'] },
            { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] },
            { letter: 'D', body: 'Quimioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['paclitaxel'] },
            { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] }
          ]
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'tier_drugs_available');
        expect(c?.passed).toBe(true);
      });

      it('falla en Recursos limitados (Tier 3) si prescribe un fármaco exclusivo de óptimos (ej. pertuzumab o T-DM1)', async () => {
        const q = {
          ...baseCase,
          tier: 3,
          vignette: 'Contexto: Recursos limitados. Paciente de 52 años con cáncer de mama...',
          stem: '¿Cuál es la conducta en recursos limitados?',
          question_options: [
            { letter: 'A', body: 'Pertuzumab más trastuzumab', is_correct: true, explanation: 'Correcta. Doble bloqueo.', drugs_used: ['pertuzumab', 'trastuzumab'] },
            { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['trastuzumab'] },
            { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] },
            { letter: 'D', body: 'Quimioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['paclitaxel'] },
            { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] }
          ]
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'tier_drugs_available');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('NO está disponible en Recursos limitados'))).toBe(true);
      });

      it('pasa en Recursos limitados (Tier 3) si prescribe fármacos disponibles (ej. trastuzumab, gemcitabina)', async () => {
        const q = {
          ...baseCase,
          tier: 3,
          vignette: 'Contexto: Recursos limitados. Paciente de 52 años con cáncer de mama...',
          stem: '¿Cuál es la conducta en recursos limitados?',
          question_options: [
            { letter: 'A', body: 'Gemcitabina más carboplatino', is_correct: true, explanation: 'Correcta. Esquema disponible.', drugs_used: ['gemcitabina', 'carboplatino'] },
            { letter: 'B', body: 'Trastuzumab monoterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['trastuzumab'] },
            { letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] },
            { letter: 'D', body: 'Quimioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: ['paclitaxel'] },
            { letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Incorrecta.', drugs_used: [] }
          ]
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'tier_drugs_available');
        expect(c?.passed).toBe(true);
      });
    });

    describe('vignette_rationale_coherence: control de coherencia viñeta ↔ justificaciones', () => {
      it('falla si la justificación menciona una edad distinta a la viñeta para la paciente', async () => {
        const q = {
          ...baseCase,
          rationale: 'En esta paciente de 68 años con cáncer de mama, el ensayo KATHERINE demostró HR 0.50 (IC 95%: 0.39-0.64; p < 0.001) a 3 años con tasa de 88.3 %.'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'vignette_rationale_coherence');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('Incoherencia en edad'))).toBe(true);
      });

      it('falla si la viñeta es premenopáusica pero la justificación asume paciente posmenopáusica', async () => {
        const q = {
          ...baseCase,
          rationale: 'Al ser una paciente posmenopáusica, la terapia en el ensayo KATHERINE demostró HR 0.50 (IC 95%: 0.39-0.64; p < 0.001) a 3 años con tasa de 88.3 %.'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'vignette_rationale_coherence');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('Incoherencia en estado menopáusico'))).toBe(true);
      });

      it('falla si la viñeta tiene Ki-67 del 15% pero la justificación cita un Ki-67 del 35% para la paciente', async () => {
        const q = {
          ...baseCase,
          rationale: 'Esta paciente presenta un Ki-67 del 35% que incrementa su riesgo. En el ensayo KATHERINE, T-DM1 demostró HR 0.50 (IC 95%: 0.39-0.64; p < 0.001) a 3 años con tasa de 88.3 %.'
        };
        const res = await verifySingleQuestion(q, {
          client: mockSupabase,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const c = res.checks.find((chk) => chk.check_name === 'vignette_rationale_coherence');
        expect(c?.passed).toBe(false);
        expect(res.blockFailures.some((b) => b.includes('Incoherencia en Ki-67'))).toBe(true);
      });
    });

    describe('misma conducta correcta en el mismo escenario y entorno', () => {
      it('pasa a severidad warn (no bloquea near_duplicate) si un caso hermano del mismo escenario y entorno tiene los mismos fármacos pero viñeta distinta', async () => {
        const mockSbWithSibling = {
          ...mockSupabase,
          from: (table: string) => {
            if (table === 'questions') {
              return {
                select: () => ({
                  eq: () => ({
                    neq: () => Promise.resolve({
                      data: [
                        {
                          id: 'sibling-123',
                          tier: 1,
                          stem: 'Pregunta hermana con viñeta distinta pero misma respuesta farmacológica',
                          vignette: 'Contexto: Recursos Nivel 1 (Tier 1). Paciente de 40 años con cáncer de mama...',
                          status: 'auto_verified',
                          question_options: [
                            { letter: 'B', body: 'T-DM1 por 14 ciclos', is_correct: true, drugs_used: ['trastuzumab emtansina'] }
                          ]
                        }
                      ]
                    })
                  })
                })
              };
            }
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            return (mockSupabase as any).from(table);
          }
        } as unknown as SupabaseClient;

        const res = await verifySingleQuestion(baseCase, {
          client: mockSbWithSibling,
          crossrefClient: mockCrossref,
          pubmedClient: mockPubMed
        });
        const cNearDup = res.checks.find((chk) => chk.check_name === 'near_duplicate');
        expect(cNearDup?.passed).toBe(true);
        expect(res.blockFailures.some((b) => b.includes('Misma conducta farmacológica'))).toBe(false);

        const cSameConduct = res.checks.find((chk) => chk.check_name === 'same_conduct_sibling');
        expect(cSameConduct?.passed).toBe(false);
        expect(cSameConduct?.severity).toBe('warn');
        expect(res.warnings.some((w) => w.includes('Misma conducta farmacológica correcta'))).toBe(true);
      });
    });
  });

  describe('Verificación de nodos de algoritmo (algorithm_nodes): detail y tier_note', () => {
    const mockCatalog: CatalogTrialEntry[] = [
      {
        id: 'trial-ea1131',
        acronym: 'EA1131',
        doi: '10.1200/jco.21.00976',
        abstract_snapshot:
          'After median follow-up of 20 months and 120 iDFS events in the 308 (78%) patients with basal subtype TNBC, the 3-year iDFS for platinum was 42% (95% CI, 30 to 53) versus 49% (95% CI, 39 to 59) for capecitabine. Grade 3 and 4 toxicities were more common with platinum agents.',
        ci_level: 95
      },
      {
        id: 'trial-ebctcg-dd',
        acronym: 'EBCTCG dosis densas',
        doi: '10.1016/s0140-6736(18)33137-4',
        abstract_snapshot:
          'Combining data from all 26 trials, fewer breast cancer recurrences were seen with dose-intense than with standard-schedule chemotherapy (10-year recurrence risk 28.0% vs 31.4%; RR 0.86, 95% CI 0.82-0.89; p<0.0001). 10-year breast cancer mortality was similarly reduced (18.9% vs 21.3%; RR 0.87, 95% CI 0.83-0.92; p<0.0001).',
        ci_level: 95
      },
      {
        id: 'trial-cleopatra',
        acronym: 'CLEOPATRA (OS)',
        doi: '10.1056/nejmoa1413513',
        abstract_snapshot:
          'The median overall survival was 56.5 months in the pertuzumab group, as compared with 40.8 months in the placebo group (hazard ratio, 0.68; 95% CI, 0.56 to 0.84; P<0.001), a difference of 15.7 months.',
        ci_level: 95
      }
    ];

    function createMockSbForNode(linkedTrialIds: string[] = []): SupabaseClient {
      return {
        from: vi.fn((table: string) => {
          if (table === 'node_trials') {
            return {
              select: vi.fn().mockReturnThis(),
              eq: vi.fn().mockResolvedValue({
                data: linkedTrialIds.map((id) => ({ trial_id: id })),
                error: null
              })
            };
          }
          if (table === 'trials') {
            return {
              select: vi.fn().mockReturnThis(),
              not: vi.fn().mockResolvedValue({ data: mockCatalog, error: null })
            };
          }
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null })
          };
        })
      } as unknown as SupabaseClient;
    }

    it('pasa numbers_match_abstract cuando detail contiene cifras exactas de EA1131 (42% vs 49%)', async () => {
      const node = {
        id: 'node-1',
        title: 'Futilidad de Platinos Adyuvantes: No Administrar Carboplatino/Cisplatino en Residual (EA1131)',
        kicker: 'Manejo en Residual',
        detail:
          'EA1131 comparó platino frente a capecitabina en enfermedad residual: la iDFS a 3 años fue de 42% con platino frente a 49% con capecitabina.',
        tier_note: 'Aplica en todos los recursos.',
        status: 'draft_ai'
      };

      const res = await verifySingleAlgorithmNode(node, {
        client: createMockSbForNode(['trial-ea1131']),
        catalogTrials: mockCatalog
      });

      const numCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numCheck?.passed).toBe(true);
      expect(res.blockFailures).toHaveLength(0);
    });

    it('falla numbers_match_abstract (block) cuando detail contiene cifras incorrectas para EA1131 (ej. 35% vs 60%)', async () => {
      const node = {
        id: 'node-2',
        title: 'Futilidad de Platinos Adyuvantes: No Administrar Carboplatino/Cisplatino en Residual (EA1131)',
        kicker: 'Manejo en Residual',
        detail:
          'EA1131 comparó platino frente a capecitabina: la iDFS a 3 años fue de 35% con platino frente a 60% con capecitabina.',
        tier_note: 'Aplica en todos los recursos.',
        status: 'draft_ai'
      };

      const res = await verifySingleAlgorithmNode(node, {
        client: createMockSbForNode(['trial-ea1131']),
        catalogTrials: mockCatalog
      });

      const numCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numCheck?.passed).toBe(false);
      expect(res.blockFailures.some((b) => b.includes('numbers_match_abstract'))).toBe(true);
    });

    it('pasa numbers_match_abstract cuando tier_note contiene diferencia exacta de CLEOPATRA (15.7 meses)', async () => {
      const node = {
        id: 'node-3',
        title: 'Primera Línea Anti-HER2: Trastuzumab + Pertuzumab + Docetaxel',
        kicker: 'Primera Línea',
        detail: 'Doble bloqueo anti-HER2 combinado con taxano.',
        tier_note:
          'Disponible exclusivamente en recursos óptimos: en CLEOPATRA (OS) el doble bloqueo prolonga la mediana en 15.7 meses frente a control.',
        status: 'draft_ai'
      };

      const res = await verifySingleAlgorithmNode(node, {
        client: createMockSbForNode(['trial-cleopatra']),
        catalogTrials: mockCatalog
      });

      const numCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numCheck?.passed).toBe(true);
      expect(res.blockFailures).toHaveLength(0);
    });

    it('falla numbers_match_abstract (block) cuando tier_note inventa una cifra no existente en el abstract (ej. 22.5 meses)', async () => {
      const node = {
        id: 'node-4',
        title: 'Primera Línea Anti-HER2: Trastuzumab + Pertuzumab + Docetaxel',
        kicker: 'Primera Línea',
        detail: 'Doble bloqueo anti-HER2 combinado con taxano.',
        tier_note:
          'Disponible exclusivamente en recursos óptimos: en CLEOPATRA (OS) el doble bloqueo prolonga la mediana en 22.5 meses frente a control.',
        status: 'draft_ai'
      };

      const res = await verifySingleAlgorithmNode(node, {
        client: createMockSbForNode(['trial-cleopatra']),
        catalogTrials: mockCatalog
      });

      const numCheck = res.checks.find((c) => c.check_name === 'numbers_match_abstract');
      expect(numCheck?.passed).toBe(false);
      expect(res.blockFailures.some((b) => b.includes('numbers_match_abstract'))).toBe(true);
    });
  });

  describe('Resolución de alias de ensayos sin DOI en el texto (Requisito 5)', () => {
    const trials: CatalogTrialEntry[] = [
      {
        id: 't-lapa',
        acronym: 'Lapatinib + capecitabina',
        doi: '10.1056/nejmoa064320',
        abstract_snapshot:
          'The hazard ratio for time to progression was 0.49 (95% CI, 0.34 to 0.71; P<0.001). The median time to progression was 8.4 months as compared with 4.4 months.'
      },
      {
        id: 't-ea1131',
        acronym: 'EA1131',
        doi: '10.1200/jco.21.00976',
        abstract_snapshot:
          'The 3-year iDFS for platinum was 42% (95% CI, 30 to 53) versus 49% (95% CI, 39 to 59) for capecitabine.'
      },
      {
        id: 't-ebctcg-dd',
        acronym: 'EBCTCG dosis densas',
        doi: '10.1016/s0140-6736(18)33137-4',
        abstract_snapshot:
          'Combining data from all 26 trials, fewer breast cancer recurrences were seen (10-year recurrence risk 28.0% vs 31.4%; RR 0.86, 95% CI 0.82-0.89; p<0.0001).'
      }
    ];

    it("reconoce 'Lapatinib + capecitabina', 'lapatinib más capecitabina' y 'Geyer' sin requerir DOI en el texto", () => {
      const aliasMap = buildTrialAliasMap(trials);

      const s1 = 'En el ensayo Lapatinib + capecitabina, la mediana de tiempo hasta progresión fue de 8.4 vs 4.4 meses (HR 0.49).';
      const r1 = findTrialsMentionedInSentence(s1, aliasMap);
      expect(r1.namedTrials.some((t) => t.acronym === 'Lapatinib + capecitabina')).toBe(true);
      expect(r1.unmatchedTrialNames).toHaveLength(0);

      const s2 = 'En el ensayo de Geyer, la combinación de lapatinib más capecitabina prolongó la mediana a 8.4 meses frente a 4.4 meses.';
      const r2 = findTrialsMentionedInSentence(s2, aliasMap);
      expect(r2.namedTrials.some((t) => t.acronym === 'Lapatinib + capecitabina')).toBe(true);
      expect(r2.unmatchedTrialNames).toHaveLength(0);

      const checkRes = verifyTextEfficacySentenceBySentence(s1, {
        catalogTrials: trials
      });
      expect(checkRes.passed).toBe(true);
    });

    it("reconoce 'EA1131' y 'ensayo EA1131' sin requerir DOI en el texto", () => {
      const aliasMap = buildTrialAliasMap(trials);

      const s1 = 'El ensayo EA1131 evaluó sales de platino frente a capecitabina: iDFS a 3 años de 42% vs 49%.';
      const r1 = findTrialsMentionedInSentence(s1, aliasMap);
      expect(r1.namedTrials.some((t) => t.acronym === 'EA1131')).toBe(true);
      expect(r1.unmatchedTrialNames).toHaveLength(0);

      const checkRes = verifyTextEfficacySentenceBySentence(s1, {
        catalogTrials: trials
      });
      expect(checkRes.passed).toBe(true);
    });

    it("reconoce 'EBCTCG dosis densas' y 'metaanálisis EBCTCG dosis densas' sin requerir DOI en el texto", () => {
      const aliasMap = buildTrialAliasMap(trials);

      const s1 = 'En el metaanálisis EBCTCG dosis densas, se redujo el riesgo de recurrencia (RR 0.86, p<0.0001).';
      const r1 = findTrialsMentionedInSentence(s1, aliasMap);
      expect(r1.namedTrials.some((t) => t.acronym === 'EBCTCG dosis densas')).toBe(true);
      expect(r1.unmatchedTrialNames).toHaveLength(0);

      const checkRes = verifyTextEfficacySentenceBySentence(s1, {
        catalogTrials: trials
      });
      expect(checkRes.passed).toBe(true);
    });
  });

});

});

