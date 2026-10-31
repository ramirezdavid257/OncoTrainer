import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import type { SupabaseClient } from '@supabase/supabase-js';
import { exportReviewBatch } from '../src/review/exporter';

describe('pipeline export-review (F3.5)', () => {
  it('exporta piezas de un escenario a archivos markdown con formato compacto y límite de 20', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'export-review-test-'));

    // Mock de supabase
    const mockSupabase = {
      from: (table: string) => {
        if (table === 'scenarios') {
          return {
            select: () => ({
              eq: () => ({
                single: async () => ({
                  data: {
                    id: '11111111-1111-1111-1111-111111111111',
                    slug: 'her2-temprano',
                    name: 'HER2+ Temprano'
                  },
                  error: null
                })
              })
            })
          };
        }

        if (table === 'questions') {
          return {
            select: () => {
              const query: Record<string, unknown> = {
                eq: () => query,
                neq: () => query,
                order: async () => ({
                  data: [
                    {
                      id: '40000000-0000-0000-0000-000000000001',
                      kind: 'clinical_case',
                      tier: 1,
                      competency: 'treatment_selection',
                      difficulty: 2,
                      version: 1,
                      status: 'auto_verified',
                      title: 'HER2+ Residual',
                      vignette: 'Mujer de 48 años con cáncer de mama HER2+...',
                      stem: '¿Cuál es la conducta recomendada?',
                      rationale: 'KATHERINE demostró superioridad de T-DM1.',
                      guideline_ref: 'NCCN 2024 Breast Cancer',
                      generation_job_id: null
                    }
                  ],
                  error: null
                })
              };
              return query;
            }
          };
        }

        if (table === 'question_options') {
          return {
            select: () => ({
              in: () => ({
                order: async () => ({
                  data: [
                    {
                      question_id: '40000000-0000-0000-0000-000000000001',
                      letter: 'A',
                      body: 'T-DM1 adyuvante por 14 ciclos',
                      is_correct: true,
                      explanation: 'Estándar en residual'
                    },
                    {
                      question_id: '40000000-0000-0000-0000-000000000001',
                      letter: 'B',
                      body: 'Continuar trastuzumab',
                      is_correct: false,
                      explanation: 'Subóptimo'
                    }
                  ],
                  error: null
                })
              })
            })
          };
        }

        if (table === 'question_trials') {
          return {
            select: () => ({
              in: async () => ({
                data: [
                  {
                    question_id: '40000000-0000-0000-0000-000000000001',
                    trial_id: '30000000-0000-0000-0000-000000000001',
                    trials: {
                      id: '30000000-0000-0000-0000-000000000001',
                      acronym: 'KATHERINE',
                      doi: '10.1056/nejmoa1814017'
                    }
                  }
                ],
                error: null
              })
            })
          };
        }

        if (table === 'verification_checks') {
          return {
            select: () => ({
              eq: () => ({
                in: async () => ({
                  data: [
                    {
                      entity_id: '40000000-0000-0000-0000-000000000001',
                      version: 1,
                      check_name: 'clinical_vignette_present',
                      severity: 'block',
                      passed: true,
                      reason: null
                    }
                  ],
                  error: null
                })
              })
            })
          };
        }

        if (table === 'trials') {
          return {
            select: () => {
              const query: Record<string, unknown> = {
                in: () => query,
                neq: () => query,
                eq: () => query,
                then: (resolve: (val: unknown) => void) =>
                  resolve({
                    data: [
                      {
                        id: '30000000-0000-0000-0000-000000000001',
                        acronym: 'KATHERINE',
                        title: 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer',
                        year: 2019,
                        phase: 'III',
                        n: 1486,
                        population: 'HER2+ con enfermedad residual post neoadyuvancia',
                        design: 'Aleatorizado, fase 3',
                        primary_endpoint: 'IDFS',
                        hr: 0.5,
                        ci_low: 0.39,
                        ci_high: 0.64,
                        ci_level: 95,
                        p_value: '<0.001',
                        key_results: 'T-DM1 redujo un 50% el riesgo de recurrencia.',
                        practice_change: 'Estándar de cuidado en residual.',
                        citation: 'von Minckwitz et al. NEJM 2019',
                        doi: '10.1056/nejmoa1814017',
                        pmid: '30516102',
                        doi_verified: true,
                        abstract_snapshot: 'Among patients with HER2-positive early breast cancer who had residual invasive disease...',
                        status: 'auto_verified',
                        version: 1,
                        generation_job_id: null
                      }
                    ],
                    error: null
                  })
              };
              return query;
            }
          };
        }

        if (table === 'trial_arms') {
          return {
            select: () => ({
              in: () => ({
                order: async () => ({
                  data: [
                    {
                      trial_id: '30000000-0000-0000-0000-000000000001',
                      label: 'T-DM1',
                      description: 'Trastuzumab emtansina 3.6 mg/kg cada 3 semanas por 14 ciclos',
                      is_control: false,
                      sort: 1
                    },
                    {
                      trial_id: '30000000-0000-0000-0000-000000000001',
                      label: 'Trastuzumab',
                      description: 'Trastuzumab 6 mg/kg cada 3 semanas por 14 ciclos',
                      is_control: true,
                      sort: 2
                    }
                  ],
                  error: null
                })
              })
            })
          };
        }

        if (table === 'generation_jobs') {
          return {
            select: () => ({
              in: async () => ({ data: [], error: null })
            })
          };
        }

        return {};
      }
    };

    const res = await exportReviewBatch({
      scenarioSlug: 'her2-temprano',
      outputDir: tmpDir,
      supabase: mockSupabase as unknown as SupabaseClient,
      date: '2026-10-30',
      maxPerBatch: 20
    });

    expect(res.totalPieces).toBe(2); // 1 trial + 1 question
    expect(res.files.length).toBe(1);
    expect(res.files[0]).toContain('2026-10-30-lote-1.md');

    const content = fs.readFileSync(res.files[0], 'utf8');
    expect(content).toContain('Lote de Revisión Clínica · HER2+ Temprano');
    expect(content).toContain('[ENSAYO] KATHERINE (2019)');
    expect(content).toContain('10.1056/nejmoa1814017');
    expect(content).toContain('Abstract Snapshot:');
    expect(content).toContain('[CASO CLÍNICO] HER2+ Residual');
    expect(content).toContain('ID corto: `40000000`');
    expect(content).toContain('Viñeta clínica:');
    expect(content).toContain('NCCN 2024 Breast Cancer');
    expect(content).toContain('⚠️ **SIN VERIFICAR**');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('divide en múltiples archivos si las piezas superan maxPerBatch', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'export-review-pagination-'));

    // Generar 25 preguntas simuladas
    const mockQuestions = Array.from({ length: 25 }, (_, i) => ({
      id: `40000000-0000-0000-0000-${(i + 1).toString(16).padStart(12, '0')}`,
      kind: 'clinical_case',
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      version: 1,
      status: 'auto_verified',
      title: `Caso ${i + 1}`,
      vignette: `Viñeta del caso ${i + 1}`,
      stem: `Pregunta ${i + 1}`,
      rationale: `Razón ${i + 1}`,
      guideline_ref: null,
      generation_job_id: null
    }));

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'scenarios') {
          return {
            select: () => ({
              eq: () => ({
                single: async () => ({
                  data: { id: 'sc-1', slug: 'her2-temprano', name: 'HER2' },
                  error: null
                })
              })
            })
          };
        }
        if (table === 'questions') {
          return {
            select: () => {
              const query: Record<string, unknown> = {
                eq: () => query,
                neq: () => query,
                order: async () => ({ data: mockQuestions, error: null })
              };
              return query;
            }
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({ in: () => ({ order: async () => ({ data: [], error: null }) }) })
          };
        }
        if (table === 'question_trials') {
          return {
            select: () => ({ in: async () => ({ data: [], error: null }) })
          };
        }
        if (table === 'verification_checks') {
          return {
            select: () => ({ eq: () => ({ in: async () => ({ data: [], error: null }) }) })
          };
        }
        if (table === 'generation_jobs') {
          return {
            select: () => ({ in: async () => ({ data: [], error: null }) })
          };
        }
        return {};
      }
    };

    const res = await exportReviewBatch({
      scenarioSlug: 'her2-temprano',
      outputDir: tmpDir,
      supabase: mockSupabase as unknown as SupabaseClient,
      date: '2026-10-30',
      maxPerBatch: 20
    });

    expect(res.totalPieces).toBe(25);
    expect(res.files.length).toBe(2);
    expect(res.files[0]).toContain('2026-10-30-lote-1.md');
    expect(res.files[1]).toContain('2026-10-30-lote-2.md');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('no incluye piezas con status rejected ni superseded (ni published)', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'export-review-exclude-'));
    const neqFilters: Record<string, string[]> = {};

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'scenarios') {
          return {
            select: () => ({
              eq: () => ({
                single: async () => ({
                  data: { id: 'sc-1', slug: 'her2-temprano', name: 'HER2' },
                  error: null
                })
              })
            })
          };
        }
        return {
          select: () => {
            const query: Record<string, unknown> = {
              eq: () => query,
              neq: (col: string, val: string) => {
                if (!neqFilters[table]) neqFilters[table] = [];
                neqFilters[table].push(`${col}!=${val}`);
                return query;
              },
              in: () => query,
              order: async () => ({ data: [], error: null })
            };
            return query;
          }
        };
      }
    };

    await exportReviewBatch({
      scenarioSlug: 'her2-temprano',
      outputDir: tmpDir,
      supabase: mockSupabase as unknown as SupabaseClient,
      date: '2026-10-31',
      maxPerBatch: 20
    });

    expect(neqFilters['questions']).toContain('status!=published');
    expect(neqFilters['questions']).toContain('status!=superseded');
    expect(neqFilters['questions']).toContain('status!=rejected');

    expect(neqFilters['flashcards']).toContain('status!=published');
    expect(neqFilters['flashcards']).toContain('status!=superseded');
    expect(neqFilters['flashcards']).toContain('status!=rejected');

    expect(neqFilters['route_chapters']).toContain('status!=published');
    expect(neqFilters['route_chapters']).toContain('status!=superseded');
    expect(neqFilters['route_chapters']).toContain('status!=rejected');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });
});
