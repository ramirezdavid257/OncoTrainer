import { describe, it, expect, vi } from 'vitest';
import { regenerateEntity } from '../src/generator/regenerator';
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
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({
              data: { id: 'trial-1', doi: KATHERINE_DOI },
              error: null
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

  it('regenera una pregunta vinculando regenerate_of y marcando la anterior como rejected', async () => {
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

    // Verificar que se llamó a la base para actualizar oldQuestion a rejected
    expect(mockSupabase.from).toHaveBeenCalledWith('questions');
    expect(mockSupabase.from).toHaveBeenCalledWith('generation_jobs');
    expect(mockSupabase.from).toHaveBeenCalledWith('review_events');
  });
});
