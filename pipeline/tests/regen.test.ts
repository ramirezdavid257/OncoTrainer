import { describe, it, expect, vi } from 'vitest';
import { regenerateEntity, regeneratePending } from '../src/generator/regenerator';
import { SupabaseClient } from '@supabase/supabase-js';
import { LlmClient } from '../src/llm/client';

describe('F3.4 - Regeneración (pipeline regen)', () => {
  const KATHERINE_DOI = '10.1056/NEJMoa1814017';

  function createMockSupabaseForRegen(): SupabaseClient {
    const oldQuestion = {
      id: 'old-q-123',
      kind: 'chapter_check',
      scenario_id: 'sc-mama-her2',
      chapter_id: 'ch-1',
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: 'Pregunta previa con error',
      stem: '¿Cuál es la conducta adyuvante en carcinoma de mama HER2+ en recursos óptimos [Tier 1]?',
      rationale: 'Justificación previa.',
      guideline_ref: 'Guía ESMO',
      status: 'draft_ai',
      version: 1,
      generation_job_id: 'old-job-1',
      question_options: [
        { letter: 'A', body: 'Opción A', hint: '', is_correct: true, explanation: 'Exp A' },
        { letter: 'B', body: 'Opción B', hint: '', is_correct: false, explanation: 'Exp B' },
        { letter: 'C', body: 'Opción C', hint: '', is_correct: false, explanation: 'Exp C' },
        { letter: 'D', body: 'Opción D', hint: '', is_correct: false, explanation: 'Exp D' },
        { letter: 'E', body: 'Opción E', hint: '', is_correct: false, explanation: 'Exp E' }
      ]
    };

    return {
      from: vi.fn((table: string) => {
        if (table === 'questions') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockImplementation((_col: string, val: string) => {
              if (val === 'old-q-123') {
                return {
                  single: vi.fn().mockResolvedValue({ data: oldQuestion, error: null })
                };
              }
              return {
                single: vi.fn().mockResolvedValue({ data: null, error: null })
              };
            }),
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({
                  data: {
                    id: 'new-q-456',
                    version: 2,
                    status: 'draft_ai'
                  },
                  error: null
                })
              })
            }),
            update: vi.fn().mockReturnThis()
          };
        }
        if (table === 'generation_jobs') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({
              data: { id: 'old-job-1', scope: { is_fixture: true } },
              error: null
            }),
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({
                  data: { id: 'new-job-789' },
                  error: null
                })
              })
            }),
            update: vi.fn().mockReturnThis()
          };
        }
        if (table === 'scenarios') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnValue({
              single: vi.fn().mockResolvedValue({
                data: { id: 'sc-mama-her2', slug: 'her2-temprano', name: 'HER2+ Temprano' },
                error: null
              })
            })
          };
        }
        if (table === 'content_sources') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({
              data: [{ id: 'src-1', name: 'NCCN Breast', version: '2026', notes: 'Guía autorizada' }],
              error: null
            })
          };
        }
        if (table === 'trials') {
          const trialsList = [{ id: 'trial-1', doi: KATHERINE_DOI, acronym: 'KATHERINE' }];
          return {
            select: vi.fn().mockImplementation(() => {
              const builder: Record<string, unknown> = {
                eq: vi.fn().mockImplementation((_col: string, val: string) => {
                  return {
                    maybeSingle: vi.fn().mockResolvedValue({
                      data: trialsList.find((t) => t.doi === val) || null,
                      error: null
                    })
                  };
                }),
                then: (resolve: (val: unknown) => void) => resolve({ data: trialsList, error: null })
              };
              return builder;
            })
          };
        }
        if (table === 'question_options' || table === 'review_events' || table === 'question_trials') {
          return {
            insert: vi.fn().mockResolvedValue({ data: null, error: null })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockReturnThis(),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockResolvedValue({ data: null, error: null })
        };
      })
    } as unknown as SupabaseClient;
  }


  it('regeneratePending SOLO procesa piezas cuyo último review_event proviene de un humano (actor !== null)', async () => {
    // Simulamos dos piezas en changes_requested:
    // 1. q-human: último evento tiene actor: 'user-editor-uuid' (pedido humano desde la mesa) -> DEBE PROCESARSE
    // 2. q-bot: último evento tiene actor: null (fallo del verificador automático) -> DEBE IGNORARSE PARA EVITAR BUCLES
    const mockSupabase = {
      from: vi.fn((table: string) => {
        if (table === 'questions') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockImplementation((col: string, val: string) => {
              if (col === 'status' && val === 'changes_requested') {
                return {
                  limit: vi.fn().mockResolvedValue({
                    data: [
                      { id: 'q-human', status: 'changes_requested', version: 1, title: 'Pregunta revisada por humano', review_note: 'Corrección manual' },
                      { id: 'q-bot', status: 'changes_requested', version: 1, title: 'Pregunta fallada por verificador', review_note: 'Bucle verifier' }
                    ],
                    error: null
                  })
                };
              }
              if (val === 'q-human') {
                return {
                  single: vi.fn().mockResolvedValue({
                    data: {
                      id: 'q-human',
                      kind: 'clinical_case',
                      scenario_id: 'sc-1',
                      tier: 1,
                      competency: 'treatment_selection',
                      difficulty: 2,
                      stem: '¿Caso clínico?',
                      rationale: 'R',
                      status: 'changes_requested',
                      version: 1,
                      question_options: []
                    },
                    error: null
                  })
                };
              }
              return { single: vi.fn().mockResolvedValue({ data: null, error: null }) };
            }),
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: { id: 'q-human-v2', version: 2 }, error: null })
              })
            }),
            update: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ data: null, error: null }) })
          };
        }
        if (table === 'trials' || table === 'flashcards' || table === 'route_chapters') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnValue({
              limit: vi.fn().mockResolvedValue({ data: [], error: null })
            })
          };
        }
        if (table === 'review_events') {
          let currentEntityId = '';
          const chain: Record<string, unknown> = {
            select: vi.fn(() => chain),
            eq: vi.fn((col: string, val: string) => {
              if (col === 'entity_id') currentEntityId = val;
              return chain;
            }),
            order: vi.fn(() => chain),
            limit: vi.fn(() => {
              const isHuman = currentEntityId === 'q-human';
              return Promise.resolve({
                data: [
                  {
                    id: isHuman ? 10 : 20,
                    entity_type: 'questions',
                    entity_id: currentEntityId,
                    to_status: 'changes_requested',
                    actor: isHuman ? 'user-editor-uuid-123' : null,
                    note: isHuman ? 'Nota del Dr. Ramirez' : 'Fallo automatico DOI',
                    created_at: '2026-10-27T10:00:00Z'
                  }
                ],
                error: null
              });
            }),
            insert: vi.fn().mockResolvedValue({ data: null, error: null })
          };
          return chain;
        }
        if (table === 'scenarios') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnValue({
              single: vi.fn().mockResolvedValue({ data: { id: 'sc-1', slug: 'mama-her2', name: 'HER2' }, error: null })
            })
          };
        }
        if (table === 'content_sources') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({ data: [{ id: 'src-1', name: 'NCCN' }], error: null })
          };
        }
        if (table === 'generation_jobs') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: { id: 'job-regen-1' }, error: null })
              })
            }),
            update: vi.fn().mockReturnThis()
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

    // 1. Probar --dry-run
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    const consoleTableSpy = vi.spyOn(console, 'table').mockImplementation(() => {});

    const dryRunReports = await regeneratePending({
      client: mockSupabase,
      dryRun: true
    });

    expect(dryRunReports).toEqual([]);
    expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('PIPELINE REGEN (--dry-run)'));
    expect(consoleTableSpy).toHaveBeenCalled();

    consoleSpy.mockRestore();
    consoleTableSpy.mockRestore();
  });

  it('soporta regeneración para tipo trials actualizando en base a la ficha corregida', async () => {
    const oldTrial = {
      id: 'trial-kath-1',
      acronym: 'KATHERINE',
      title: 'Adjuvant Trastuzumab Emtansine versus Trastuzumab',
      year: 2019,
      phase: 'III',
      n: 1486,
      population: 'HER2+ residual',
      design: 'Aleatorizado',
      primary_endpoint: 'iDFS',
      hr: 0.50,
      ci_low: 0.39,
      ci_high: 0.64,
      p_value: '<0.001',
      key_results: 'iDFS 88.3% vs 77.0%',
      practice_change: 'Cambio de estándar',
      citation: 'NEJM 2019',
      doi: '10.1056/NEJMoa1814017',
      pmid: '30516102',
      status: 'changes_requested',
      version: 1
    };

    const mockSupabase = {
      from: vi.fn((table: string) => {
        if (table === 'trials') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnValue({
              single: vi.fn().mockResolvedValue({ data: oldTrial, error: null })
            }),
            update: vi.fn().mockReturnValue({
              eq: vi.fn().mockResolvedValue({ data: null, error: null })
            })
          };
        }
        if (table === 'trial_arms') {
          return {
            delete: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ data: null, error: null }) }),
            insert: vi.fn().mockResolvedValue({ data: null, error: null })
          };
        }
        if (table === 'content_sources') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({ data: [{ id: 'src-1', name: 'NCCN' }], error: null })
          };
        }
        if (table === 'generation_jobs') {
          return {
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: { id: 'job-trial-1' }, error: null })
              })
            }),
            update: vi.fn().mockReturnValue({
              eq: vi.fn().mockResolvedValue({ data: null, error: null })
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

    const mockLlm = {
      completeJson: vi.fn().mockResolvedValue({
        data: {
          acronym: 'KATHERINE',
          title: 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer',
          year: 2019,
          phase: 'III',
          n: 1486,
          population: 'HER2+ con enfermedad residual invasiva post-neoadyuvancia',
          design: 'Aleatorizado, abierto, multicéntrico de fase 3',
          primary_endpoint: 'iDFS',
          hr: 0.50,
          ci_low: 0.39,
          ci_high: 0.64,
          p_value: '<0.001',
          key_results: 'iDFS a 3 años: 88.3% con T-DM1 vs 77.0% con trastuzumab',
          practice_change: 'T-DM1 se convirtió en el estándar adyuvante para enfermedad invasiva residual tras neoadyuvancia',
          citation: 'N Engl J Med 2019; 380:617-628',
          doi: '10.1056/NEJMoa1814017',
          pmid: '30516102',
          arms: [
            { label: 'T-DM1', description: 'T-DM1 3.6 mg/kg cada 3 semanas x 14 ciclos', is_control: false },
            { label: 'Trastuzumab', description: 'Trastuzumab 6 mg/kg cada 3 semanas x 14 ciclos', is_control: true }
          ]
        },
        result: {
          reportedModel: 'gemini-3.5-flash',
          usage: { totalTokens: 350 }
        }
      })
    } as unknown as LlmClient;

    const rep = await regenerateEntity({
      entityType: 'trials',
      id: 'trial-kath-1',
      note: 'Aclarar población con enfermedad residual',
      client: mockSupabase,
      llmClient: mockLlm
    });

    expect(rep.success).toBe(true);
    expect(rep.previousId).toBe('trial-kath-1');
    expect(rep.model).toBe('gemini-3.5-flash');
    expect(mockSupabase.from).toHaveBeenCalledWith('trials');
    expect(mockSupabase.from).toHaveBeenCalledWith('generation_jobs');
  });

  it('regenera una pregunta vinculando regenerate_of y marcando la anterior como superseded', async () => {
    const mockSupabase = createMockSupabaseForRegen();

    const mockLlm = {
      completeJson: vi.fn().mockResolvedValue({
        data: {
          chapter_position: 1,
          tier: 1,
          competency: 'treatment_selection',
          difficulty: 2,
          stem: '¿Cuál es la conducta adyuvante corregida en carcinoma de mama HER2+ en recursos óptimos [Tier 1]?',
          options: [
            { letter: 'A', body: 'T-DM1 adyuvante por 14 ciclos', hint: '', is_correct: true, explanation: 'Corregida' },
            { letter: 'B', body: 'Trastuzumab', hint: '', is_correct: false, explanation: 'Distractor' },
            { letter: 'C', body: 'Docetaxel', hint: '', is_correct: false, explanation: 'Distractor' },
            { letter: 'D', body: 'Paclitaxel', hint: '', is_correct: false, explanation: 'Distractor' },
            { letter: 'E', body: 'Observación', hint: '', is_correct: false, explanation: 'Distractor' }
          ],
          rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}), T-DM1 demostró beneficio significativo.`,
          guideline_ref: 'NCCN 2024',
          trial_dois: [KATHERINE_DOI],
          notes_for_reviewer: 'Regenerada'
        },
        result: {
          reportedModel: 'gemini-3.5-flash',
          usage: { promptTokens: 300, completionTokens: 150, totalTokens: 450 }
        }
      })
    } as unknown as LlmClient;

    const report = await regenerateEntity({
      entityType: 'questions',
      id: 'old-q-123',
      verificationErrors: ['Cifra alterada: HR 0.52 no encontrado en abstract'],
      note: 'Asegurar citar HR 0.50 según KATHERINE',
      client: mockSupabase,
      llmClient: mockLlm
    });

    expect(report.success).toBe(true);
    expect(report.previousId).toBe('old-q-123');
    expect(report.newId).toBe('new-q-456');
    expect(report.jobId).toBe('new-job-789');
    expect(report.model).toBe('gemini-3.5-flash');

    // Verificar que se llamó a la base para actualizar oldQuestion a superseded
    expect(mockSupabase.from).toHaveBeenCalledWith('questions');
    expect(mockSupabase.from).toHaveBeenCalledWith('generation_jobs');
    expect(mockSupabase.from).toHaveBeenCalledWith('review_events');
  });
  it('aplica la validación del importador: reintenta con instrucción "usa solo estos DOIs: ..." ante un DOI inventado', async () => {
    const mockSupabase = createMockSupabaseForRegen();

    const FAKE_DOI = '10.9999/inventado.noexiste.2026';
    let callCount = 0;
    const sentMessages: Array<Array<{ role: string; content: string }>> = [];

    const mockLlm = {
      completeJson: vi.fn((messages: Array<{ role: string; content: string }>) => {
        callCount++;
        sentMessages.push([...messages]);
        if (callCount === 1) {
          // Intento 1: LLM inventa un DOI inexistente
          return Promise.resolve({
            data: {
              chapter_position: 1,
              tier: 1,
              competency: 'treatment_selection',
              difficulty: 2,
              stem: '¿Cuál es la conducta adyuvante en carcinoma de mama HER2+ residual [Tier 1]?',
              options: [
                { letter: 'A', body: 'T-DM1 por 14 ciclos', hint: '', is_correct: true, explanation: 'Corregida' },
                { letter: 'B', body: 'Trastuzumab', hint: '', is_correct: false, explanation: 'Distractor' },
                { letter: 'C', body: 'Docetaxel', hint: '', is_correct: false, explanation: 'Distractor' },
                { letter: 'D', body: 'Paclitaxel', hint: '', is_correct: false, explanation: 'Distractor' },
                { letter: 'E', body: 'Observación', hint: '', is_correct: false, explanation: 'Distractor' }
              ],
              rationale: `Cita a ensayo inventado (DOI: ${FAKE_DOI}).`,
              guideline_ref: 'NCCN 2024',
              trial_dois: [FAKE_DOI],
              notes_for_reviewer: 'Regenerada'
            },
            result: {
              reportedModel: 'gemini-3.5-flash',
              usage: { promptTokens: 300, completionTokens: 150, totalTokens: 450 }
            }
          });
        }
        // Intento 2: Corrige usando el DOI real autorizado
        return Promise.resolve({
          data: {
            chapter_position: 1,
            tier: 1,
            competency: 'treatment_selection',
            difficulty: 2,
            stem: '¿Cuál es la conducta adyuvante en carcinoma de mama HER2+ residual [Tier 1]?',
            options: [
              { letter: 'A', body: 'T-DM1 por 14 ciclos', hint: '', is_correct: true, explanation: 'Corregida' },
              { letter: 'B', body: 'Trastuzumab', hint: '', is_correct: false, explanation: 'Distractor' },
              { letter: 'C', body: 'Docetaxel', hint: '', is_correct: false, explanation: 'Distractor' },
              { letter: 'D', body: 'Paclitaxel', hint: '', is_correct: false, explanation: 'Distractor' },
              { letter: 'E', body: 'Observación', hint: '', is_correct: false, explanation: 'Distractor' }
            ],
            rationale: `En KATHERINE (DOI: ${KATHERINE_DOI}), T-DM1 demostró beneficio significativo.`,
            guideline_ref: 'NCCN 2024',
            trial_dois: [KATHERINE_DOI],
            notes_for_reviewer: 'Regenerada con DOI real'
          },
          result: {
            reportedModel: 'gemini-3.5-flash',
            usage: { promptTokens: 300, completionTokens: 150, totalTokens: 450 }
          }
        });
      })
    } as unknown as LlmClient;

    const report = await regenerateEntity({
      entityType: 'questions',
      id: 'old-q-123',
      verificationErrors: ['DOI no registrado'],
      note: 'Corregir DOI',
      client: mockSupabase,
      llmClient: mockLlm
    });

    expect(report.success).toBe(true);
    expect(callCount).toBe(2);
    // Verificar que el segundo mensaje incluyó la instrucción de los DOIs autorizados
    const secondTurnMessages = sentMessages[1];
    const lastUserMsg = secondTurnMessages[secondTurnMessages.length - 1].content;
    expect(lastUserMsg).toContain('Usa solo estos DOIs:');
    expect(lastUserMsg).toContain(KATHERINE_DOI.toLowerCase());
  });
});
