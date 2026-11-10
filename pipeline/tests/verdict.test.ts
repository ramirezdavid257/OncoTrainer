import { describe, it, expect, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import type { SupabaseClient } from '@supabase/supabase-js';
import { applyVerdict } from '../src/review/verdictApplier';

describe('pipeline apply-verdict (F3.5)', () => {
  it('rechaza archivos que no cumplen con el esquema veredicto.schema.json', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-invalid-'));
    const invalidPath = path.join(tmpDir, 'invalido-veredicto.json');

    // Falta review_note obligatorio
    fs.writeFileSync(
      invalidPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        items: [
          {
            id: '40000000-0000-0000-0000-000000000001',
            action: 'approve'
          }
        ]
      }),
      'utf8'
    );

    await expect(applyVerdict(invalidPath)).rejects.toThrow(/no cumple el esquema estricto/);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('política transaccional todo-o-nada: si una pieza no existe, no modifica ninguna', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-trans-'));
    const verdictPath = path.join(tmpDir, 'test-veredicto.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        items: [
          {
            id: '40000000-0000-0000-0000-000000000001',
            action: 'approve',
            review_note: 'Aprobado caso 1'
          },
          {
            id: 'ffffffff-ffff-ffff-ffff-ffffffffffff', // No existe
            action: 'approve',
            review_note: 'Aprobado caso inexistente'
          }
        ]
      }),
      'utf8'
    );

    const updateSpy = vi.fn();
    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => {
                if (val === '40000000-0000-0000-0000-000000000001') {
                  return {
                    data: [
                      {
                        id: val,
                        version: 1,
                        status: 'auto_verified',
                        title: 'HER2',
                        stem: 'Pregunta'
                      }
                    ],
                    error: null
                  };
                }
                return { data: [], error: null };
              }
            }),
            update: updateSpy
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              eq: () => ({ data: [], error: null })
            })
          };
        }
        return {};
      }
    };

    await expect(applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })).rejects.toThrow(
      /Validación de lote fallida. NINGUNA pieza fue modificada/
    );
    expect(updateSpy).not.toHaveBeenCalled();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('aplica approve, reject y regen correctamente y genera el archivo -resultado.md', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-success-'));
    const verdictPath = path.join(tmpDir, '2026-10-30-calibracion-veredicto.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'Coordinador Clínico IA (Claude)',
        date: '2026-10-30',
        items: [
          {
            id: '30000000-0000-0000-0000-000000000001',
            entity_type: 'trials',
            action: 'approve',
            review_note: 'Aprobación de ensayo KATHERINE'
          },
          {
            id: '40000000-0000-0000-0000-000000000001',
            entity_type: 'questions',
            action: 'approve',
            review_note: 'Aprobación de caso clínico 1'
          },
          {
            id: '40000000-0000-0000-0000-000000000002',
            entity_type: 'questions',
            action: 'reject',
            review_note: 'Caso redundante con caso previo'
          },
          {
            id: '40000000-0000-0000-0000-000000000003',
            entity_type: 'questions',
            action: 'regen',
            review_note: 'Datos desactualizados',
            regen_instructions: 'Usar datos de seguimiento a 5 años'
          }
        ]
      }),
      'utf8'
    );

    const updatedTrials: Array<Record<string, unknown>> = [];
    const updatedQuestions: Array<Record<string, unknown>> = [];

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'trials') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: [
                  {
                    id: val,
                    version: 1,
                    status: 'auto_verified',
                    acronym: 'KATHERINE',
                    year: 2019
                  }
                ],
                error: null
              })
            }),
            update: (payload: Record<string, unknown>) => ({
              eq: (_col: string, val: string) => {
                updatedTrials.push({ id: val, ...payload });
                return { error: null };
              }
            })
          };
        }

        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: [
                  {
                    id: val,
                    version: 1,
                    status: 'auto_verified',
                    title: `Caso ${val}`,
                    stem: `Stem ${val}`
                  }
                ],
                error: null
              })
            }),
            update: (payload: Record<string, unknown>) => ({
              eq: (_col: string, val: string) => {
                updatedQuestions.push({ id: val, ...payload });
                return { error: null };
              }
            })
          };
        }

        if (table === 'verification_checks') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  eq: () => {
                    const ret = {
                      data: [
                        { check_name: 'numbers_match_abstract', severity: 'block', passed: true, checked_at: '2026-10-30T10:00:00Z' },
                        { check_name: 'doi_exists', severity: 'block', passed: true, checked_at: '2026-10-30T10:00:00Z' }
                      ],
                      error: null
                    };
                    return {
                      ...ret,
                      order: () => Promise.resolve(ret)
                    };
                  }
                })
              })
            })
          };
        }

        return {};
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });

    expect(res.totalItems).toBe(4);
    expect(res.approvedCount).toBe(2);
    expect(res.rejectedCount).toBe(1);
    expect(res.regenCount).toBe(1);

    // Verificar actualizaciones en base de datos
    expect(updatedTrials).toEqual([
      {
        id: '30000000-0000-0000-0000-000000000001',
        status: 'published',
        review_note: 'Aprobación de ensayo KATHERINE'
      }
    ]);

    expect(updatedQuestions).toContainEqual({
      id: '40000000-0000-0000-0000-000000000001',
      status: 'published',
      review_note: 'Aprobación de caso clínico 1'
    });

    expect(updatedQuestions).toContainEqual({
      id: '40000000-0000-0000-0000-000000000002',
      status: 'rejected',
      review_note: 'Caso redundante con caso previo'
    });

    const regenItem = updatedQuestions.find((q) => q.id === '40000000-0000-0000-0000-000000000003');
    expect(regenItem).toBeDefined();
    expect(regenItem?.status).toBe('changes_requested');
    expect(regenItem?.review_note).toContain('Usar datos de seguimiento a 5 años');

    // Verificar que se generó el archivo resultado en markdown
    expect(fs.existsSync(res.resultMarkdownPath)).toBe(true);
    const mdContent = fs.readFileSync(res.resultMarkdownPath, 'utf8');
    expect(mdContent).toContain('Resultado de Aplicación de Veredictos');
    expect(mdContent).toContain('coordinador-ia@oncotrainer.local');
    expect(mdContent).toContain('30000000');
    expect(mdContent).toContain('published');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('rechaza approve si la pieza se encuentra en changes_requested (no se modifica nada)', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-not-auto-'));
    const verdictPath = path.join(tmpDir, 'veredicto-changes-requested.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        items: [
          {
            id: '30000000-0000-0000-0000-000000000001',
            entity_type: 'trials',
            action: 'approve',
            review_note: 'Aprobación indebida de pieza en changes_requested'
          }
        ]
      }),
      'utf8'
    );

    const updateSpy = vi.fn();
    const mockSupabase = {
      from: (table: string) => {
        if (table === 'trials') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: [
                  {
                    id: val,
                    version: 1,
                    status: 'changes_requested',
                    acronym: 'NSABP B-31',
                    year: 2005
                  }
                ],
                error: null
              })
            }),
            update: updateSpy
          };
        }
        return {};
      }
    };

    await expect(applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })).rejects.toThrow(
      /La acción 'approve' solo procede si la pieza está en estado 'auto_verified' \(estado actual: 'changes_requested'\)/
    );
    expect(updateSpy).not.toHaveBeenCalled();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('rechaza approve si la pieza tiene un check block fallado en su versión actual (todo o nada)', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-block-fail-'));
    const verdictPath = path.join(tmpDir, 'veredicto-block-fail.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        items: [
          {
            id: '30000000-0000-0000-0000-000000000001',
            entity_type: 'trials',
            action: 'approve',
            review_note: 'Aprobar ensayo con check block fallado'
          }
        ]
      }),
      'utf8'
    );

    const updateSpy = vi.fn();
    const mockSupabase = {
      from: (table: string) => {
        if (table === 'trials') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: [
                  {
                    id: val,
                    version: 1,
                    status: 'auto_verified',
                    acronym: 'NSABP B-31',
                    year: 2005
                  }
                ],
                error: null
              })
            }),
            update: updateSpy
          };
        }
        if (table === 'verification_checks') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  eq: () => {
                    const ret = {
                      data: [
                        { check_name: 'numbers_match_abstract', severity: 'block', passed: false, checked_at: '2026-10-30T10:00:00Z' }
                      ],
                      error: null
                    };
                    return {
                      ...ret,
                      order: () => Promise.resolve(ret)
                    };
                  }
                })
              })
            })
          };
        }
        return {};
      }
    };

    await expect(applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })).rejects.toThrow(
      /Tiene controles de verificación 'block' fallados \(numbers_match_abstract\) en su versión actual v1/
    );
    expect(updateSpy).not.toHaveBeenCalled();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve: re-verifica y no publica si fallan controles bloqueantes tras edición', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-edit-block-'));
    const verdictPath = path.join(tmpDir, 'veredicto-edit-block.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        items: [
          {
            id: '40000000-0000-0000-0000-000000000001',
            entity_type: 'questions',
            action: 'edit_and_approve',
            review_note: 'Edición con error clínico que no pasará verify',
            changes: {
              stem: 'Nuevo stem editado'
            }
          }
        ]
      }),
      'utf8'
    );

    const publishSpy = vi.fn();
    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => {
                const row = {
                  id: val,
                  version: 1,
                  status: 'auto_verified',
                  stem: 'Stem editado',
                  competency: 'treatment_selection',
                  tier: 1,
                  scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
                };
                return {
                  data: [row],
                  single: () => Promise.resolve({ data: row, error: null }),
                  error: null
                };
              },
              in: () => Promise.resolve({
                data: [{
                  id: '40000000-0000-0000-0000-000000000001',
                  version: 1,
                  status: 'auto_verified',
                  stem: 'Stem editado',
                  competency: 'treatment_selection',
                  tier: 1,
                  scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
                }],
                error: null
              })
            }),
            update: (payload: Record<string, unknown>) => ({
              eq: (_col: string, _val: string) => {
                if (payload.status === 'published') {
                  publishSpy();
                }
                return { error: null };
              }
            }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({
              eq: () => ({
                data: [], // Sin opciones: causará falla de verifySingleQuestion
                error: null
              })
            }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        if (table === 'question_trials') {
          return {
            select: () => ({
              eq: () => ({ data: [], error: null })
            })
          };
        }
        if (table === 'verification_checks') {
          return {
            insert: () => Promise.resolve({ error: null })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          in: vi.fn().mockResolvedValue({ data: [], error: null }),
          neq: vi.fn().mockResolvedValue({ data: [], error: null }),
          single: vi.fn().mockResolvedValue({ data: null, error: null }),
          maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null })
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.approvedCount).toBe(0);
    expect(res.editedAndApprovedCount).toBe(0);
    expect(res.details[0].success).toBe(false);
    expect(res.details[0].error).toMatch(/Fallo de verificación tras edición \(bloqueante\)/);
    expect(publishSpy).not.toHaveBeenCalled();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve para flashcards: actualiza front/back, re-verifica y publica si pasa los controles', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-fc-edit-'));
    const verdictPath = path.join(tmpDir, 'veredicto-fc-edit.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        items: [
          {
            id: '50000000-0000-0000-0000-000000000001',
            entity_type: 'flashcards',
            action: 'edit_and_approve',
            review_note: 'Ajuste en front y back sustentado en KATHERINE',
            changes: {
              front: 'Enfermedad residual post-neoadyuvancia en KATHERINE',
              back: 'T-DM1 demostró beneficio con HR 0.50 (IC 95 % 0.39 a 0.64; P < 0.001).'
            }
          }
        ]
      }),
      'utf8'
    );

    const publishSpy = vi.fn();
    const updatePayloads: Record<string, unknown>[] = [];
    const insertedFc: Record<string, unknown>[] = [];
    const fcRow = {
      id: '50000000-0000-0000-0000-000000000001',
      version: 1,
      status: 'auto_verified',
      deck: 'trials',
      front: 'Texto previo',
      back: 'Respuesta previa',
      trial_id: 't-kat-1',
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
    };

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'flashcards') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: val === fcRow.id ? [fcRow] : [],
                single: () => Promise.resolve({ data: fcRow, error: null }),
                then: (resolve: (val: unknown) => void) => resolve({ data: val === fcRow.id ? [fcRow] : [], error: null }),
                error: null
              }),
              in: () => ({ data: [fcRow], error: null })
            }),
            update: (payload: Record<string, unknown>) => {
              updatePayloads.push(payload);
              if (payload.status === 'superseded') fcRow.status = 'superseded';
              if (payload.status === 'published') publishSpy();
              return {
                eq: () => ({ error: null })
              };
            },
            insert: (payload: Record<string, unknown>) => {
              insertedFc.push(payload);
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-kat-1',
                    acronym: 'KATHERINE',
                    doi: '10.1056/NEJMoa1814017',
                    abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                    ci_level: 95,
                    n: 1486
                  }
                ],
                error: null
              }),
              eq: () => ({
                maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
              })
            })
          };
        }
        if (table === 'verification_checks') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  eq: () => ({
                    order: () => Promise.resolve({
                      data: [
                        { check_name: 'valid_json_schema', severity: 'block', passed: true },
                        { check_name: 'numbers_match_abstract', severity: 'block', passed: true }
                      ],
                      error: null
                    })
                  })
                })
              })
            }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          in: vi.fn().mockResolvedValue({ data: [], error: null })
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.editedAndApprovedCount).toBe(1);
    expect(res.details[0].success).toBe(true);
    expect(res.details[0].finalStatus).toBe('published');
    expect(publishSpy).toHaveBeenCalled();
    expect(fcRow.front).toBe('Texto previo');
    expect(fcRow.status).toBe('superseded');
    expect(insertedFc[0].front).toBe('Enfermedad residual post-neoadyuvancia en KATHERINE');
    expect(insertedFc[0].version).toBe(2);

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve para flashcards: falla y no publica si introduce cifras no presentes en el abstract', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-fc-fail-'));
    const verdictPath = path.join(tmpDir, 'veredicto-fc-fail.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        items: [
          {
            id: '50000000-0000-0000-0000-000000000002',
            entity_type: 'flashcards',
            action: 'edit_and_approve',
            review_note: 'Ajuste con cifra falsa',
            changes: {
              front: 'Enfermedad residual post-neoadyuvancia en KATHERINE',
              back: 'T-DM1 demostró beneficio con HR 0.12 no sustentado.'
            }
          }
        ]
      }),
      'utf8'
    );

    const publishSpy = vi.fn();
    const fcRow = {
      id: '50000000-0000-0000-0000-000000000002',
      version: 1,
      status: 'auto_verified',
      deck: 'trials',
      front: 'Texto previo',
      back: 'Respuesta previa',
      trial_id: 't-kat-1',
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
    };

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'flashcards') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: val === fcRow.id ? [fcRow] : [],
                single: () => Promise.resolve({ data: fcRow, error: null }),
                error: null
              }),
              in: () => ({ data: [fcRow], error: null })
            }),
            update: (payload: Record<string, unknown>) => {
              if (payload.front) fcRow.front = payload.front as string;
              if (payload.back) fcRow.back = payload.back as string;
              if (payload.status === 'published') publishSpy();
              return {
                eq: () => ({ error: null })
              };
            },
            insert: () => Promise.resolve({ error: null })
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-kat-1',
                    acronym: 'KATHERINE',
                    doi: '10.1056/NEJMoa1814017',
                    abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                    ci_level: 95,
                    n: 1486
                  }
                ],
                error: null
              }),
              eq: () => ({
                maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
              })
            })
          };
        }
        if (table === 'verification_checks') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => ({
                  eq: () => ({
                    order: () => Promise.resolve({
                      data: [
                        { check_name: 'valid_json_schema', severity: 'block', passed: true },
                        { check_name: 'numbers_match_abstract', severity: 'block', passed: true }
                      ],
                      error: null
                    })
                  })
                })
              })
            }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          in: vi.fn().mockResolvedValue({ data: [], error: null })
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.editedAndApprovedCount).toBe(0);
    expect(res.details[0].success).toBe(false);
    expect(res.details[0].error).toMatch(/Fallo de verificación tras edición \(bloqueante\)/);
    expect(publishSpy).not.toHaveBeenCalled();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve para route_chapters: actualiza narrative/paradigm_shift/title, re-verifica y publica si pasa', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-rc-edit-'));
    const verdictPath = path.join(tmpDir, 'veredicto-rc-edit.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        items: [
          {
            id: '60000000-0000-0000-0000-000000000001',
            entity_type: 'route_chapters',
            action: 'edit_and_approve',
            review_note: 'Ajuste en narrative y paradigm_shift de capítulo',
            changes: {
              title: 'La era del bloqueo anti-HER2 adyuvante',
              narrative: 'En los ensayos pivotales B-31 y N9831, la adición de trastuzumab redujo la recurrencia con HR 0.48 (P < 0.0001).',
              paradigm_shift: 'Trastuzumab transformó una enfermedad agresiva en una patología con alto potencial de curación.'
            }
          }
        ]
      }),
      'utf8'
    );

    const publishSpy = vi.fn();
    const insertedRc: Record<string, unknown>[] = [];
    const rcRow = {
      id: '60000000-0000-0000-0000-000000000001',
      version: 1,
      status: 'auto_verified',
      position: 1,
      era: 'Era Moderna',
      title: 'Título anterior',
      narrative: 'Narrativa anterior',
      paradigm_shift: 'Cambio anterior',
      reading_minutes: 5,
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
    };

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'route_chapters') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: val === rcRow.id ? [rcRow] : [],
                single: () => Promise.resolve({ data: rcRow, error: null }),
                then: (resolve: (val: unknown) => void) => resolve({ data: val === rcRow.id ? [rcRow] : [], error: null }),
                error: null
              }),
              in: () => ({ data: [rcRow], error: null })
            }),
            update: (payload: Record<string, unknown>) => {
              if (payload.status === 'superseded') rcRow.status = 'superseded';
              if (payload.status === 'published') publishSpy();
              return {
                eq: () => ({ error: null })
              };
            },
            insert: (payload: Record<string, unknown>) => {
              insertedRc.push(payload);
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'chapter_trials') {
          return {
            select: () => ({
              eq: () => ({ data: [], error: null })
            })
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-b31-1',
                    acronym: 'B-31',
                    doi: '10.1056/NEJMoa052122',
                    abstract_snapshot: 'At 3 years, 394 events of disease recurrence were reported with doxorubicin and cyclophosphamide followed by paclitaxel with trastuzumab, representing a 52 percent decrease (hazard ratio, 0.48; P<0.0001).',
                    ci_level: 95,
                    n: 3351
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
                eq: () => ({
                  eq: () => ({
                    order: () => Promise.resolve({
                      data: [
                        { check_name: 'valid_json_schema', severity: 'block', passed: true },
                        { check_name: 'numbers_match_abstract', severity: 'block', passed: true }
                      ],
                      error: null
                    })
                  })
                })
              })
            }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          in: vi.fn().mockResolvedValue({ data: [], error: null })
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.editedAndApprovedCount).toBe(1);
    expect(res.details[0].success).toBe(true);
    expect(res.details[0].finalStatus).toBe('published');
    expect(publishSpy).toHaveBeenCalled();
    expect(rcRow.title).toBe('Título anterior');
    expect(rcRow.status).toBe('superseded');
    expect(insertedRc[0].title).toBe('La era del bloqueo anti-HER2 adyuvante');
    expect(insertedRc[0].version).toBe(2);

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('acepta source_key para resolver piezas (questions y trials) en apply-verdict', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-sourcekey-'));
    const verdictPath = path.join(tmpDir, 'sourcekey-veredicto.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'Coordinador Clínico IA',
        items: [
          {
            id: 'her2-temprano/02-casos-a.json#0',
            action: 'reject',
            review_note: 'Rechazo resuelto por source_key'
          },
          {
            id: 'her2-temprano/01-ensayos.json#0',
            action: 'reject',
            review_note: 'Rechazo de ensayo resuelto por source_key'
          }
        ]
      }),
      'utf8'
    );

    const updatedQuestions: Array<Record<string, unknown>> = [];
    const updatedTrials: Array<Record<string, unknown>> = [];

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => {
                if (val === 'her2-temprano/02-casos-a.json#0') {
                  return {
                    data: [{
                      id: '40000000-0000-0000-0000-000000000001',
                      version: 1,
                      status: 'changes_requested',
                      title: 'Caso por source_key',
                      stem: 'Stem'
                    }],
                    error: null
                  };
                }
                return { data: [], error: null };
              }
            }),
            update: (patch: Record<string, unknown>) => ({
              eq: (_col: string, val: string) => {
                updatedQuestions.push({ id: val, ...patch });
                return Promise.resolve({ error: null });
              }
            })
          };
        }

        if (table === 'trials') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => {
                if (val === 'her2-temprano/01-ensayos.json#0') {
                  return {
                    data: [{
                      id: '30000000-0000-0000-0000-000000000001',
                      version: 1,
                      status: 'changes_requested',
                      acronym: 'KATHERINE',
                      year: 2019
                    }],
                    error: null
                  };
                }
                return { data: [], error: null };
              }
            }),
            update: (patch: Record<string, unknown>) => ({
              eq: (_col: string, val: string) => {
                updatedTrials.push({ id: val, ...patch });
                return Promise.resolve({ error: null });
              }
            })
          };
        }

        if (table === 'review_events') {
          return {
            insert: () => Promise.resolve({ error: null })
          };
        }

        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis()
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.rejectedCount).toBe(2);
    expect(res.details[0].success).toBe(true);
    expect(res.details[0].id).toBe('40000000-0000-0000-0000-000000000001');
    expect(res.details[1].success).toBe(true);
    expect(res.details[1].id).toBe('30000000-0000-0000-0000-000000000001');
    expect(updatedQuestions[0].status).toBe('rejected');
    expect(updatedTrials[0].status).toBe('rejected');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve sobre pieza publicada crea nueva versión (v2) y pasa v1 a superseded', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-edit-pub-'));
    const verdictPath = path.join(tmpDir, 'test-veredicto.json');

    const publishedId = '371e614b-b12a-4f69-8749-99cd6a5705e7';
    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador',
        date: '2026-11-01',
        items: [
          {
            id: publishedId,
            entity_type: 'questions',
            action: 'edit_and_approve',
            review_note: 'Aprobación con corrección de polaridad',
            changes: {
              options: [
                {
                  match_body: 'Texto C',
                  explanation: 'Incorrecta. Explicación corregida.'
                }
              ]
            }
          }
        ]
      }),
      'utf8'
    );

    const insertedRows: Array<{ table: string; data: unknown }> = [];
    const updatedRows: Array<{ table: string; id: string; patch: unknown }> = [];

    const publishedQuestion = {
      id: publishedId,
      version: 1,
      status: 'published',
      title: 'HER2 caso publicado',
      stem: 'Paciente con cáncer de mama HER2+ temprano en contexto de recursos óptimos. ¿Cuál es la conducta recomendada?',
      rationale: 'Sustentado en KATHERINE (DOI: 10.1056/NEJMoa1814017).',
      guideline_ref: 'NCCN v1.2024',
      tier: 1,
      source_key: 'her2-temprano/02-casos.json#0',
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
    };

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => {
                if (val === publishedId) {
                  return {
                    data: [publishedQuestion],
                    single: () => Promise.resolve({
                      data: publishedQuestion,
                      error: null
                    }),
                    error: null
                  };
                }
                return {
                  data: [],
                  single: () => Promise.resolve({ data: null, error: null }),
                  error: null
                };
              }
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'questions', data });
              return Promise.resolve({ error: null });
            },
            update: (patch: Record<string, unknown>) => ({
              eq: (_col: string, val: string) => {
                updatedRows.push({ table: 'questions', id: val, patch });
                if (val === publishedId && patch.status) publishedQuestion.status = patch.status as string;
                return Promise.resolve({ error: null });
              }
            })
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({
              eq: () => Promise.resolve({
                data: [
                  { letter: 'A', body: 'Texto A', is_correct: true, explanation: 'Correcta. Bien.' },
                  { letter: 'B', body: 'Texto B', is_correct: false, explanation: 'Incorrecta. Mal.' },
                  { letter: 'C', body: 'Texto C', is_correct: false, explanation: 'Correcta. Mal redactada.' },
                  { letter: 'D', body: 'Texto D', is_correct: false, explanation: 'Incorrecta. Mal.' },
                  { letter: 'E', body: 'Texto E', is_correct: false, explanation: 'Incorrecta. Mal.' }
                ],
                error: null
              })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'question_options', data });
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-kat-1',
                    acronym: 'KATHERINE',
                    doi: '10.1056/NEJMoa1814017',
                    abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                    ci_level: 95,
                    n: 1486
                  }
                ],
                error: null
              }),
              eq: () => ({
                maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
              })
            }),
            update: () => ({
              eq: () => Promise.resolve({ error: null })
            })
          };
        }
        if (table === 'question_trials' || table === 'question_drugs') {
          return {
            select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        if (table === 'verification_checks' || table === 'review_events') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => Promise.resolve({ data: [{ check_name: 'doi_exists', severity: 'block', passed: true }], error: null })
              })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table, data });
              return Promise.resolve({ error: null });
            }
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis()
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.totalItems).toBe(1);
    expect(res.details[0].success).toBe(true);
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('tras edit_and_approve en preguntas, la versión superseded conserva el texto original byte a byte', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-immutable-'));
    const verdictPath = path.join(tmpDir, '2026-11-01-veredicto-test.json');

    const originalOldQuestion = {
      id: '40000000-0000-0000-0000-000000000001',
      version: 1,
      status: 'published',
      title: 'Título Original Inmutable',
      stem: 'Paciente con cáncer de mama HER2+ temprano en contexto de recursos óptimos. ¿Cuál es la conducta recomendada?',
      vignette: 'Mujer de 52 años con cáncer de mama HER2+ temprano.',
      rationale: 'Sustentado en KATHERINE (DOI: 10.1056/NEJMoa1814017).',
      guideline_ref: 'NCCN v1.2024',
      tier: 1,
      source_key: 'her2-temprano/test.json#1',
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20',
      molecular_subtypes: ['luminal_b_her2pos']
    };

    const originalOldOptions = [
      { id: 'opt-1', question_id: originalOldQuestion.id, letter: 'A', body: 'Opción A Original', is_correct: true, explanation: 'Correcta.' },
      { id: 'opt-2', question_id: originalOldQuestion.id, letter: 'B', body: 'Opción B Original', is_correct: false, explanation: 'Incorrecta.' },
      { id: 'opt-3', question_id: originalOldQuestion.id, letter: 'C', body: 'Opción C Original', is_correct: false, explanation: 'Incorrecta.' },
      { id: 'opt-4', question_id: originalOldQuestion.id, letter: 'D', body: 'Opción D Original', is_correct: false, explanation: 'Incorrecta.' },
      { id: 'opt-5', question_id: originalOldQuestion.id, letter: 'E', body: 'Opción E Original', is_correct: false, explanation: 'Incorrecta.' }
    ];

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        date: '2026-11-01',
        items: [
          {
            id: originalOldQuestion.id,
            entity_type: 'questions',
            action: 'edit_and_approve',
            review_note: 'Ajuste de dosis y aclaración',
            changes: {
              title: 'Título Nuevo Modificado',
              options: [
                {
                  match_body: 'Opción C Original',
                  body: 'Opción C Modificada y Corregida'
                }
              ]
            }
          }
        ]
      }),
      'utf8'
    );

    const updatedRows: Array<{ table: string; id: string; patch: Record<string, unknown> }> = [];
    const insertedRows: Array<{ table: string; data: unknown }> = [];

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: () => ({
                data: [originalOldQuestion],
                error: null,
                single: () => Promise.resolve({ data: { ...originalOldQuestion }, error: null }),
                then: (resolve: (val: unknown) => void) => resolve({ data: [originalOldQuestion], error: null })
              }),
              in: () => Promise.resolve({
                data: [{
                  id: originalOldQuestion.id,
                  status: 'published',
                  version: 1,
                  source_key: originalOldQuestion.source_key,
                  scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
                }],
                error: null
              })
            }),
            update: (patch: Record<string, unknown>) => ({
              eq: (_col: string, id: string) => {
                updatedRows.push({ table: 'questions', id, patch });
                if (patch.status) originalOldQuestion.status = patch.status as string;
                return Promise.resolve({ error: null });
              }
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'questions', data });
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({
              eq: () => Promise.resolve({ data: originalOldOptions.map(o => ({ ...o })), error: null })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'question_options', data });
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-kat-1',
                    acronym: 'KATHERINE',
                    doi: '10.1056/NEJMoa1814017',
                    abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                    ci_level: 95,
                    n: 1486
                  }
                ],
                error: null
              }),
              eq: () => ({
                maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
              })
            }),
            update: () => ({
              eq: () => Promise.resolve({ error: null })
            })
          };
        }
        if (table === 'question_trials' || table === 'question_drugs') {
          return {
            select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        if (table === 'verification_checks' || table === 'review_events') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => Promise.resolve({ data: [], error: null })
              })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table, data });
              return Promise.resolve({ error: null });
            }
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis()
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.totalItems).toBe(1);
    expect(res.details[0].success).toBe(true);

    // Verificar que el update sobre la versión previa (superseded) NO tocó el contenido clínico
    const oldQUpdate = updatedRows.find(u => u.table === 'questions' && u.id === originalOldQuestion.id);
    expect(oldQUpdate).toBeDefined();
    expect(oldQUpdate!.patch.status).toBe('superseded');
    expect(oldQUpdate!.patch.title).toBeUndefined();
    expect(oldQUpdate!.patch.stem).toBeUndefined();
    expect(oldQUpdate!.patch.vignette).toBeUndefined();
    expect(oldQUpdate!.patch.rationale).toBeUndefined();

    // Las opciones de la versión anterior jamás fueron actualizadas en BD
    const oldOptUpdate = updatedRows.find(u => u.table === 'question_options');
    expect(oldOptUpdate).toBeUndefined();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve para questions: actualiza la explicación de una opción por match_body y publica la nueva versión con el texto nuevo', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-opt-exp-'));
    const verdictPath = path.join(tmpDir, '2026-11-08-veredicto-opt-exp.json');

    const originalOldQuestion = {
      id: '40000000-0000-0000-0000-000000000099',
      version: 1,
      status: 'published',
      title: 'Título de caso clínico de prueba para match_body',
      stem: '¿Cuál es la conducta adyuvante recomendada en una paciente con carcinoma de mama HER2+ y enfermedad residual invasiva en recursos óptimos?',
      vignette: 'Mujer de 48 años con cáncer de mama HER2+ metastásico. Contexto: Recursos óptimos.',
      vignette_data: [{ label: 'Edad', value: '48 años' }],
      rationale: 'En KATHERINE (DOI: 10.1056/NEJMoa1814017), T-DM1 demostró reducción de recurrencia.',
      guideline_ref: 'NCCN Guidelines Breast Cancer v4.2026: BINV-16',
      source_key: 'her2-opt-match-body-test',
      competency: 'treatment_selection',
      tier: 1,
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20',
      molecular_subtypes: ['her2_enriquecido']
    };

    const originalOldOptions = [
      {
        question_id: originalOldQuestion.id,
        letter: 'A',
        body: 'Trastuzumab emtansina (T-DM1) intravenoso en adyuvancia.',
        is_correct: true,
        explanation: 'Correcta. En KATHERINE se demostró reducción.',
        drugs_used: ['trastuzumab emtansina']
      },
      {
        question_id: originalOldQuestion.id,
        letter: 'B',
        body: 'Trastuzumab en monoterapia.',
        is_correct: false,
        explanation: 'Explicación antigua de opción B antes de edición.',
        drugs_used: ['trastuzumab']
      },
      {
        question_id: originalOldQuestion.id,
        letter: 'C',
        body: 'Doxorrubicina liposomal pegilada en monoterapia.',
        is_correct: false,
        explanation: 'Explicación antigua de opción C que será sustituida.',
        drugs_used: []
      },
      {
        question_id: originalOldQuestion.id,
        letter: 'D',
        body: 'Paclitaxel semanal.',
        is_correct: false,
        explanation: 'Incorrecta.',
        drugs_used: ['paclitaxel']
      },
      {
        question_id: originalOldQuestion.id,
        letter: 'E',
        body: 'Observación clínica.',
        is_correct: false,
        explanation: 'Incorrecta.',
        drugs_used: []
      }
    ];

    const newExplanationC = 'Explicación NUEVA y actualizada de la opción C tras edit_and_approve por match_body.';

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        date: '2026-11-08',
        items: [
          {
            id: originalOldQuestion.id,
            entity_type: 'questions',
            action: 'edit_and_approve',
            review_note: 'Aprobado con edición de explicación por match_body',
            changes: {
              options: [
                {
                  match_body: 'Doxorrubicina liposomal pegilada en monoterapia',
                  explanation: newExplanationC
                }
              ]
            }
          }
        ]
      }),
      'utf8'
    );

    const updatedRows: Array<{ table: string; id: string; patch: Record<string, unknown> }> = [];
    const insertedRows: Array<{ table: string; data: unknown }> = [];

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: () => ({
                data: [originalOldQuestion],
                error: null,
                single: () => Promise.resolve({ data: { ...originalOldQuestion }, error: null }),
                then: (resolve: (val: unknown) => void) => resolve({ data: [originalOldQuestion], error: null })
              }),
              in: () => Promise.resolve({
                data: [{
                  id: originalOldQuestion.id,
                  status: 'published',
                  version: 1,
                  source_key: originalOldQuestion.source_key,
                  scenario_id: originalOldQuestion.scenario_id
                }],
                error: null
              })
            }),
            update: (patch: Record<string, unknown>) => ({
              eq: (_col: string, id: string) => {
                updatedRows.push({ table: 'questions', id, patch });
                if (patch.status) originalOldQuestion.status = patch.status as string;
                return Promise.resolve({ error: null });
              }
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'questions', data });
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({
              eq: () => Promise.resolve({ data: originalOldOptions.map(o => ({ ...o })), error: null })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'question_options', data });
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-kat-1',
                    acronym: 'KATHERINE',
                    doi: '10.1056/NEJMoa1814017',
                    abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                    ci_level: 95,
                    n: 1486
                  }
                ],
                error: null
              }),
              eq: () => ({
                maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
              })
            }),
            update: () => ({
              eq: () => Promise.resolve({ error: null })
            })
          };
        }
        if (table === 'question_trials' || table === 'question_drugs') {
          return {
            select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }),
            insert: () => Promise.resolve({ error: null })
          };
        }
        if (table === 'verification_checks' || table === 'review_events') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => Promise.resolve({ data: [], error: null })
              })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table, data });
              return Promise.resolve({ error: null });
            }
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis()
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.totalItems).toBe(1);
    expect(res.details[0].success).toBe(true);
    expect(res.details[0].action).toBe('edit_and_approve');
    expect(res.details[0].finalStatus).toBe('published');

    // Verificar que la nueva versión v2 tiene la opción C con la nueva explicación
    const insertedOptionsCall = insertedRows.find(r => r.table === 'question_options');
    expect(insertedOptionsCall).toBeDefined();
    const insertedOptions = insertedOptionsCall!.data as Array<{ letter: string; body: string; explanation: string }>;
    const optC = insertedOptions.find(o => o.letter === 'C');
    expect(optC).toBeDefined();
    expect(optC!.explanation).toBe(newExplanationC);

    // Verificar que la nueva versión fue publicada
    const newQUpdate = updatedRows.find(u => u.table === 'questions' && u.patch.status === 'published');
    expect(newQUpdate).toBeDefined();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('tras edit_and_approve en flashcards, genera version + 1 y pasa la anterior a superseded', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-fc-'));
    const verdictPath = path.join(tmpDir, '2026-11-01-veredicto-fc.json');

    const originalOldFc = {
      id: '50000000-0000-0000-0000-000000000001',
      version: 1,
      status: 'published',
      front: '¿Anverso Original?',
      back: 'Reverso Original',
      deck: 'trials'
    };

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        date: '2026-11-01',
        items: [
          {
            id: originalOldFc.id,
            entity_type: 'flashcards',
            action: 'edit_and_approve',
            review_note: 'Ajuste de anverso',
            changes: {
              front: '¿Anverso Nuevo Corregido?'
            }
          }
        ]
      }),
      'utf8'
    );

    const updatedRows: Array<{ table: string; id: string; patch: Record<string, unknown> }> = [];
    const insertedRows: Array<{ table: string; data: unknown }> = [];

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'flashcards') {
          return {
            select: () => ({
              eq: () => ({
                data: [originalOldFc],
                error: null,
                single: () => Promise.resolve({ data: { ...originalOldFc }, error: null }),
                then: (resolve: (val: unknown) => void) => resolve({ data: [originalOldFc], error: null })
              }),
              in: () => Promise.resolve({
                data: [{
                  id: originalOldFc.id,
                  status: 'published',
                  version: 1,
                  scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
                }],
                error: null
              })
            }),
            update: (patch: Record<string, unknown>) => ({
              eq: (_col: string, id: string) => {
                updatedRows.push({ table: 'flashcards', id, patch });
                return Promise.resolve({ error: null });
              }
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table: 'flashcards', data });
              return Promise.resolve({ error: null });
            }
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              not: () => ({
                data: [
                  {
                    id: 't-kat-1',
                    acronym: 'KATHERINE',
                    doi: '10.1056/NEJMoa1814017',
                    abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                    ci_level: 95,
                    n: 1486
                  }
                ],
                error: null
              }),
              eq: () => ({
                maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
              })
            })
          };
        }
        if (table === 'verification_checks' || table === 'review_events') {
          return {
            select: () => ({
              eq: () => ({
                eq: () => Promise.resolve({ data: [], error: null })
              })
            }),
            insert: (data: unknown) => {
              insertedRows.push({ table, data });
              return Promise.resolve({ error: null });
            }
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis()
        };
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.totalItems).toBe(1);
    expect(res.details[0].success).toBe(true);

    const oldFcUpdate = updatedRows.find(u => u.table === 'flashcards' && u.id === originalOldFc.id);
    expect(oldFcUpdate).toBeDefined();
    expect(oldFcUpdate!.patch.status).toBe('superseded');
    expect(oldFcUpdate!.patch.front).toBeUndefined();

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve es rechazado si la pieza está en rejected, changes_requested o draft_ai', async () => {
    for (const invalidStatus of ['rejected', 'changes_requested', 'draft_ai']) {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `verdict-status-${invalidStatus}-`));
      const verdictPath = path.join(tmpDir, 'veredicto-invalid-status.json');

      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          items: [
            {
              id: '40000000-0000-0000-0000-000000000099',
              entity_type: 'questions',
              action: 'edit_and_approve',
              review_note: 'Intento de edit_and_approve sobre estado invalido',
              changes: {
                stem: 'Nuevo stem válido para la prueba de estado'
              }
            }
          ]
        }),
        'utf8'
      );

      const updateSpy = vi.fn();
      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: (_col: string, _val: string) => ({
                  data: [
                    {
                      id: _val,
                      version: 1,
                      status: invalidStatus,
                      title: 'Caso',
                      stem: 'Stem anterior'
                    }
                  ],
                  error: null
                })
              }),
              update: updateSpy
            };
          }
          if (table === 'trials') {
            return {
              select: () => ({
                eq: () => ({ data: [], error: null })
              })
            };
          }
          return {};
        }
      };

      await expect(
        applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })
      ).rejects.toThrow(
        new RegExp(`edit_and_approve solo procede sobre piezas 'published' o 'auto_verified' \\(estado actual: '${invalidStatus}'\\)`)
      );
      expect(updateSpy).not.toHaveBeenCalled();

      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });

  it('reject y regen permiten despublicar formalmente una pieza published y registran el cambio', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-unpublish-'));
    const verdictPath = path.join(tmpDir, 'veredicto-despublicar.json');

    fs.writeFileSync(
      verdictPath,
      JSON.stringify({
        scenario: 'her2-temprano',
        reviewer: 'coordinador-ia@oncotrainer.local',
        items: [
          {
            id: '40000000-0000-0000-0000-000000000010',
            entity_type: 'questions',
            action: 'reject',
            review_note: 'reversión: publicada por error en cambio de nomenclatura'
          },
          {
            id: '40000000-0000-0000-0000-000000000020',
            entity_type: 'questions',
            action: 'regen',
            review_note: 'reversión: publicada por error en cambio de nomenclatura',
            regen_instructions: 'Instrucciones originales del coordinador'
          }
        ]
      }),
      'utf8'
    );

    const updatedQuestions: Array<{ id: string; status: string; review_note: string }> = [];

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, val: string) => ({
                data: [
                  {
                    id: val,
                    version: 2,
                    status: 'published',
                    title: `Caso publicado ${val}`,
                    stem: `Stem ${val}`
                  }
                ],
                error: null
              })
            }),
            update: (payload: { status: string; review_note: string }) => ({
              eq: (_col: string, val: string) => {
                updatedQuestions.push({ id: val, ...payload });
                return { error: null };
              }
            })
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              eq: () => ({ data: [], error: null })
            })
          };
        }
        return {};
      }
    };

    const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
    expect(res.totalItems).toBe(2);
    expect(res.rejectedCount).toBe(1);
    expect(res.regenCount).toBe(1);

    expect(updatedQuestions).toContainEqual({
      id: '40000000-0000-0000-0000-000000000010',
      status: 'rejected',
      review_note: 'reversión: publicada por error en cambio de nomenclatura'
    });

    const regenItem = updatedQuestions.find(q => q.id === '40000000-0000-0000-0000-000000000020');
    expect(regenItem).toBeDefined();
    expect(regenItem?.status).toBe('changes_requested');
    expect(regenItem?.review_note).toContain('reversión: publicada por error en cambio de nomenclatura');
    expect(regenItem?.review_note).toContain('Instrucciones originales del coordinador');

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('edit_and_approve sobre pieza auto_verified exige veredicto firmado por el coordinador', async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'verdict-coord-req-'));
    const verdictUnsignedPath = path.join(tmpDir, 'veredicto-unsigned.json');
    const verdictSignedPath = path.join(tmpDir, 'veredicto-signed.json');

    const unsignedPayload = {
      scenario: 'her2-temprano',
      // Sin campo reviewer (edición mecánica o script sin firma del coordinador)
      items: [
        {
          id: '40000000-0000-0000-0000-000000000030',
          entity_type: 'questions',
          action: 'edit_and_approve',
          review_note: 'Ajuste mecánico de texto sin firma de coordinador',
          changes: {
            stem: 'Nuevo stem válido tras edición'
          }
        }
      ]
    };

    const signedPayload = {
      scenario: 'her2-temprano',
      reviewer: 'coordinador-ia@oncotrainer.local',
      items: [
        {
          id: '40000000-0000-0000-0000-000000000030',
          entity_type: 'questions',
          action: 'edit_and_approve',
          review_note: 'Aprobación formal con edición por el coordinador',
          changes: {
            stem: 'Nuevo stem válido tras edición'
          }
        }
      ]
    };

    fs.writeFileSync(verdictUnsignedPath, JSON.stringify(unsignedPayload), 'utf8');
    fs.writeFileSync(verdictSignedPath, JSON.stringify(signedPayload), 'utf8');

    const mockQuestion = {
      id: '40000000-0000-0000-0000-000000000030',
      version: 1,
      status: 'auto_verified',
      stem: 'Stem previo',
      vignette: 'Viñeta clínica completa de al menos 15 palabras para pasar verificación',
      rationale: 'Justificación detallada de al menos 15 palabras para pasar verificación',
      competency: 'treatment_selection',
      tier: 1,
      scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
    };

    const mockSupabase = {
      from: (table: string) => {
        if (table === 'questions') {
          return {
            select: () => ({
              eq: (_col: string, _val: string) => ({
                data: [mockQuestion],
                single: () => Promise.resolve({ data: mockQuestion, error: null }),
                error: null
              })
            })
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({
              eq: () => ({ data: [], error: null })
            })
          };
        }
        if (table === 'trials') {
          return {
            select: () => ({
              eq: () => ({ data: [], error: null })
            })
          };
        }
        return {};
      }
    };

    // 1. Debe fallar con error explícito si NO está firmado por el coordinador
    await expect(
      applyVerdict(verdictUnsignedPath, { supabase: mockSupabase as unknown as SupabaseClient })
    ).rejects.toThrow(
      /edit_and_approve sobre piezas 'auto_verified' exige un veredicto firmado por el coordinador/
    );

    // 2. En dry-run debe pasar la pre-validación si SÍ está firmado por el coordinador
    const dryRunRes = await applyVerdict(verdictSignedPath, {
      supabase: mockSupabase as unknown as SupabaseClient,
      dryRun: true
    });
    expect(dryRunRes.totalItems).toBe(1);
    expect(dryRunRes.editedAndApprovedCount).toBe(1);

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  describe('reclassify_tier: acción de reclasificación de entorno', () => {
    it('falla si el veredicto no está firmado por el coordinador', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'reclassify-unsigned-'));
      const verdictPath = path.join(tmpDir, '2026-11-06-veredicto-test.json');

      const mockQuestion = {
        id: '50000000-0000-0000-0000-000000000001',
        version: 1,
        status: 'published',
        tier: 2,
        title: 'Caso a reclasificar',
        stem: '¿Conducta?',
        vignette: 'Viñeta clínica para reclasificar...',
        rationale: 'Rationale...',
        competency: 'treatment_selection',
        scenario_id: '17247d50-3332-467a-8a91-96462017ac20'
      };

      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'agente-ia@oncotrainer.local', // No es el coordinador
          date: '2026-11-06',
          items: [
            {
              id: mockQuestion.id,
              entity_type: 'questions',
              action: 'reclassify_tier',
              target_tier: 1,
              review_note: 'Reclasificación a recursos óptimos',
              changes: {
                stem: '¿Cuál es la conducta en recursos óptimos?'
              }
            }
          ]
        }),
        'utf8'
      );

      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: (_col: string, _val: string) => ({
                  data: [mockQuestion],
                  single: () => Promise.resolve({ data: mockQuestion, error: null }),
                  error: null
                })
              })
            };
          }
          return {};
        }
      };

      await expect(
        applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })
      ).rejects.toThrow(/reclassify_tier exige un veredicto firmado por el coordinador/);

      fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    it('crea versión nueva (v2), asigna target_tier y pasa la versión previa a superseded', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'reclassify-signed-'));
      const verdictPath = path.join(tmpDir, '2026-11-06-veredicto-signed.json');

      const questionId = '50000000-0000-0000-0000-000000000002';
      const mockQuestion = {
        id: questionId,
        version: 1,
        status: 'published',
        tier: 2,
        title: 'Caso en Tier 2',
        stem: '¿Conducta en recursos intermedios?',
        vignette: 'Contexto: Recursos limitados con pago parcial. Paciente de 52 años con cáncer de mama ductal...',
        rationale: 'Sustentado en KATHERINE (DOI: 10.1056/NEJMoa1814017).',
        guideline_ref: 'NCCN v1.2024',
        scenario_id: '17247d50-3332-467a-8a91-96462017ac20',
        source_key: 'her2-temprano/test-reclass.json#1',
        molecular_subtypes: ['luminal_b_her2pos']
      };

      const mockOptions = [
        { id: 'opt-1', question_id: questionId, letter: 'A', body: 'T-DM1 adyuvante', is_correct: true, explanation: 'Correcta.' },
        { id: 'opt-2', question_id: questionId, letter: 'B', body: 'Trastuzumab', is_correct: false, explanation: 'Incorrecta.' },
        { id: 'opt-3', question_id: questionId, letter: 'C', body: 'Observación', is_correct: false, explanation: 'Incorrecta.' },
        { id: 'opt-4', question_id: questionId, letter: 'D', body: 'Quimioterapia', is_correct: false, explanation: 'Incorrecta.' },
        { id: 'opt-5', question_id: questionId, letter: 'E', body: 'Radioterapia', is_correct: false, explanation: 'Incorrecta.' }
      ];

      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'coordinador-ia@oncotrainer.local',
          date: '2026-11-06',
          items: [
            {
              id: questionId,
              entity_type: 'questions',
              action: 'reclassify_tier',
              target_tier: 1,
              review_note: 'Aprobada reclasificación a Recursos óptimos',
              changes: {
                title: 'Caso en recursos óptimos',
                vignette: 'Contexto: Recursos óptimos. Paciente de 52 años con cáncer de mama ductal...',
                stem: '¿Cuál es la conducta recomendada en recursos óptimos?',
                options: [
                  {
                    match_body: 'T-DM1 adyuvante',
                    body: 'T-DM1 adyuvante en recursos óptimos',
                    explanation: 'Correcta en recursos óptimos.'
                  }
                ]
              }
            }
          ]
        }),
        'utf8'
      );

      const insertedRows: Array<{ table: string; data: unknown }> = [];
      const updatedRows: Array<{ table: string; id: string; patch: unknown }> = [];

      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: (_col: string, _val: string) => ({
                  data: [mockQuestion],
                  single: () => Promise.resolve({ data: mockQuestion, error: null }),
                  error: null
                })
              }),
              insert: (data: unknown) => {
                insertedRows.push({ table: 'questions', data });
                return Promise.resolve({ error: null });
              },
              update: (patch: Record<string, unknown>) => ({
                eq: (_col: string, val: string) => {
                  updatedRows.push({ table: 'questions', id: val, patch });
                  return Promise.resolve({ error: null });
                }
              })
            };
          }
          if (table === 'question_options') {
            return {
              select: () => ({
                eq: () => Promise.resolve({ data: mockOptions, error: null })
              }),
              insert: (data: unknown) => {
                insertedRows.push({ table: 'question_options', data });
                return Promise.resolve({ error: null });
              }
            };
          }
          if (table === 'question_trials' || table === 'question_drugs') {
            return {
              select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }),
              insert: () => Promise.resolve({ error: null })
            };
          }
          if (table === 'trials') {
            return {
              select: () => ({
                not: () => ({
                  data: [
                    {
                      id: 't-kat-1',
                      acronym: 'KATHERINE',
                      doi: '10.1056/NEJMoa1814017',
                      abstract_snapshot: 'At the primary analysis, invasive disease-free survival was significantly higher in the trastuzumab emtansine group than in the trastuzumab group (hazard ratio, 0.50; 95% confidence interval, 0.39 to 0.64; P<0.001).',
                      ci_level: 95,
                      n: 1486
                    }
                  ],
                  error: null
                }),
                eq: () => ({
                  maybeSingle: () => Promise.resolve({ data: { doi: '10.1056/NEJMoa1814017' } })
                })
              }),
              update: () => ({
                eq: () => Promise.resolve({ error: null })
              })
            };
          }
          if (table === 'verification_checks' || table === 'review_events') {
            return {
              select: () => ({
                eq: () => ({
                  eq: () => Promise.resolve({ data: [{ check_name: 'doi_exists', severity: 'block', passed: true }], error: null })
                })
              }),
              insert: (data: unknown) => {
                insertedRows.push({ table, data });
                return Promise.resolve({ error: null });
              }
            };
          }
          return {
            select: vi.fn().mockReturnThis(),
            insert: vi.fn().mockResolvedValue({ data: null, error: null }),
            update: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis()
          };
        }
      };

      const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
      expect(res.totalItems).toBe(1);
      expect(res.details[0].success).toBe(true);
      expect(res.reclassifiedCount).toBe(1);

      // Versión previa pasa a superseded
      const supersededUpdate = updatedRows.find((r) => r.id === questionId);
      expect(supersededUpdate).toBeDefined();
      expect((supersededUpdate?.patch as Record<string, unknown>).status).toBe('superseded');

      // Nueva versión insertada con tier = 1 y version = 2
      const newQuestionInsert = insertedRows.find((r) => r.table === 'questions');
      expect(newQuestionInsert).toBeDefined();
      const newQData = newQuestionInsert?.data as Record<string, unknown>;
      expect(newQData.tier).toBe(1);
      expect(newQData.version).toBe(2);
      expect(newQData.stem).toBe('¿Cuál es la conducta recomendada en recursos óptimos?');

      fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    it('si la nueva versión falla a mitad de camino, borra la versión nueva y restaura la original', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'reclassify-rollback-'));
      const verdictPath = path.join(tmpDir, '2026-11-06-veredicto-rollback.json');

      const questionId = '50000000-0000-0000-0000-000000000003';
      const mockQuestion = {
        id: questionId,
        version: 1,
        status: 'published',
        tier: 2,
        title: 'Caso HER2+ temprano en recursos óptimos',
        stem: '¿Cuál es la conducta recomendada en recursos óptimos?',
        vignette: 'Mujer de 52 años con cáncer de mama HER2+ temprano. Contexto: Recursos óptimos.',
        rationale: 'Sustentado en KATHERINE (DOI: 10.1056/NEJMoa1814017).',
        review_note: 'Nota original',
        guideline_ref: 'NCCN v1.2024',
        scenario_id: '17247d50-3332-467a-8a91-96462017ac20',
        source_key: 'her2-temprano/test-rollback.json#1'
      };
      const mockOptions = ['A', 'B', 'C', 'D', 'E'].map((letter, i) => ({
        id: `opt-${letter}`,
        question_id: questionId,
        letter,
        body: `Opción ${letter}`,
        is_correct: i === 0,
        explanation: 'Explicación.'
      }));

      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'coordinador-ia@oncotrainer.local',
          date: '2026-11-06',
          items: [
            {
              id: questionId,
              entity_type: 'questions',
              action: 'reclassify_tier',
              target_tier: 1,
              review_note: 'Reclasificación que fallará al copiar opciones',
              changes: {
                title: 'Caso HER2+ temprano en recursos óptimos v2',
                vignette: 'Mujer de 52 años con cáncer de mama HER2+ temprano. Contexto: Recursos óptimos.'
              }
            }
          ]
        }),
        'utf8'
      );

      const updatedRows: Array<{ table: string; id: string; patch: Record<string, unknown> }> = [];
      const deletedRows: Array<{ table: string; col: string; val: string }> = [];
      const insertedQuestions: Array<Record<string, unknown>> = [];
      const deletable = (table: string) => ({
        eq: (col: string, val: string) => {
          deletedRows.push({ table, col, val });
          return Promise.resolve({ error: null });
        }
      });

      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: () => ({
                  data: [mockQuestion],
                  single: () => Promise.resolve({ data: mockQuestion, error: null }),
                  error: null
                })
              }),
              insert: (data: Record<string, unknown>) => {
                insertedQuestions.push(data);
                return Promise.resolve({ error: null });
              },
              update: (patch: Record<string, unknown>) => ({
                eq: (_col: string, val: string) => {
                  updatedRows.push({ table, id: val, patch });
                  return Promise.resolve({ error: null });
                }
              }),
              delete: () => deletable(table)
            };
          }
          if (table === 'question_options') {
            return {
              select: () => ({ eq: () => Promise.resolve({ data: mockOptions, error: null }) }),
              insert: () => Promise.resolve({ error: { message: 'fallo simulado al copiar opciones' } }),
              delete: () => deletable(table)
            };
          }
          return {
            select: () => ({
              eq: () => Promise.resolve({ data: [], error: null }),
              not: () => ({ data: [], error: null })
            }),
            insert: () => Promise.resolve({ error: null }),
            update: () => ({ eq: () => Promise.resolve({ error: null }) }),
            delete: () => deletable(table)
          };
        }
      };

      const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
      expect(res.details[0].success).toBe(false);
      expect(res.details[0].error).toMatch(/fallo simulado al copiar opciones/);
      expect(res.details[0].error).toMatch(/Se revirtió el cambio/);

      const newId = insertedQuestions[0]?.id as string;
      expect(newId).toBeDefined();
      // La versión nueva se borra
      expect(deletedRows.some((d) => d.table === 'questions' && d.col === 'id' && d.val === newId)).toBe(true);
      // La original pasa a superseded y luego vuelve a su estado previo
      const originalUpdates = updatedRows.filter((r) => r.id === questionId);
      expect(originalUpdates[0].patch.status).toBe('superseded');
      expect(originalUpdates.at(-1)?.patch.status).toBe('published');
      expect(originalUpdates.at(-1)?.patch.review_note).toBe('Nota original');

      fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    it('una pieza nunca pasa a superseded si la verificación de la nueva versión falla (blindaje atómico)', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'atomic-verify-'));
      const verdictPath = path.join(tmpDir, 'test-atomic-verify.json');

      const questionId = '60000000-0000-0000-0000-000000000001';
      const mockQuestion = {
        id: questionId,
        version: 1,
        status: 'published',
        tier: 1,
        title: 'Cáncer HER2+ temprano en recursos óptimos',
        stem: '¿Cuál es la conducta recomendada en recursos óptimos?',
        vignette: 'Mujer de 52 años con cáncer de mama HER2+ temprano. Contexto: Recursos óptimos.',
        rationale: 'Sustentado en KATHERINE (DOI: 10.1056/NEJMoa1814017).',
        review_note: 'Nota original',
        guideline_ref: 'NCCN v1.2024',
        scenario_id: '17247d50-3332-467a-8a91-96462017ac20',
        source_key: 'her2-temprano/test-atomic.json#1'
      };
      const mockOptions = ['A', 'B', 'C', 'D', 'E'].map((letter, i) => ({
        id: `opt-${letter}`,
        question_id: questionId,
        letter,
        body: `Opción ${letter}`,
        is_correct: i === 0,
        explanation: 'Explicación.'
      }));

      // Veredicto que introduce un cambio con término obsoleto (Tier) que fallará en verifySingleQuestion
      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'coordinador-ia@oncotrainer.local',
          date: '2026-11-09',
          items: [
            {
              id: questionId,
              entity_type: 'questions',
              action: 'edit_and_approve',
              review_note: 'Edición con término prohibido que debe fallar verificación en memoria',
              changes: {
                title: 'Pregunta con término prohibido en Tier 1'
              }
            }
          ]
        }),
        'utf8'
      );

      const updatedRows: Array<{ table: string; id: string; patch: Record<string, unknown> }> = [];
      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: () => ({
                  data: [mockQuestion],
                  single: () => Promise.resolve({ data: mockQuestion, error: null }),
                  error: null
                })
              }),
              insert: () => Promise.resolve({ error: null }),
              update: (patch: Record<string, unknown>) => ({
                eq: (_col: string, val: string) => {
                  updatedRows.push({ table, id: val, patch });
                  return Promise.resolve({ error: null });
                }
              })
            };
          }
          if (table === 'question_options') {
            return {
              select: () => ({ eq: () => Promise.resolve({ data: mockOptions, error: null }) })
            };
          }
          return {
            select: () => ({
              eq: () => Promise.resolve({ data: [], error: null }),
              not: () => ({ data: [], error: null })
            }),
            insert: () => Promise.resolve({ error: null }),
            update: () => ({ eq: () => Promise.resolve({ error: null }) })
          };
        }
      };

      const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
      expect(res.details[0].success).toBe(false);
      expect(res.details[0].error).toMatch(/Fallo de verificación tras edición/);

      // BLINDAJE ATÓMICO: La versión previa NUNCA fue tocada con status: 'superseded'
      const supersededUpdate = updatedRows.find(
        (u) => u.table === 'questions' && u.id === questionId && u.patch.status === 'superseded'
      );
      expect(supersededUpdate).toBeUndefined();
      expect(mockQuestion.status).toBe('published');

      fs.rmSync(tmpDir, { recursive: true, force: true });
    });
  });

  describe('restore_superseded: rescate de piezas varadas', () => {
    it('restaura y publica una versión nueva (v4) a partir de una pieza superseded sin versión activa', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'restore-verdict-'));
      const verdictPath = path.join(tmpDir, 'test-restore-veredicto.json');

      const strandedId = 'fca0b05c-1e01-4eb5-8eb5-87b19df172bb';
      const mockStranded = {
        id: strandedId,
        version: 3,
        status: 'superseded',
        tier: 1,
        title: 'Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en acceso completo',
        vignette: 'Mujer de 51 años con cáncer de mama HER2+ temprano pT2 pN1a M0. Contexto: Acceso completo.',
        stem: '¿Cuál es el esquema de tratamiento sistémico adyuvante más apropiado?',
        rationale: 'Sustentado en KATHERINE (DOI: 10.1056/NEJMoa1814017).',
        guideline_ref: 'ASCO 2023',
        scenario_id: '17247d50-3332-467a-8a91-96462017ac20',
        source_key: 'her2-temprano/02-casos-ancla.json#11'
      };

      const mockOptions = [
        { letter: 'A', body: 'Opción A', is_correct: false, explanation: 'Exp A' },
        { letter: 'B', body: 'Opción B', is_correct: false, explanation: 'Exp B' },
        { letter: 'C', body: 'Opción C', is_correct: true, explanation: 'Exp C' },
        { letter: 'D', body: 'Opción D', is_correct: false, explanation: 'Exp D' },
        { letter: 'E', body: 'Opción E', is_correct: false, explanation: 'Exp E' }
      ].map((o) => ({ ...o, id: `opt-${o.letter}`, question_id: strandedId }));

      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'coordinador-ia@oncotrainer.local',
          date: '2026-11-09',
          items: [
            {
              id: strandedId,
              entity_type: 'questions',
              action: 'restore_superseded',
              review_note: 'Restaurada y publicada en recursos óptimos',
              changes: {
                title: 'Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en recursos óptimos',
                vignette: 'Mujer de 51 años con cáncer de mama HER2+ temprano pT2 pN1a M0. Contexto: Recursos óptimos.'
              }
            }
          ]
        }),
        'utf8'
      );

      const insertedQuestions: Array<Record<string, unknown>> = [];
      const updatedQuestions: Array<{ id: string; patch: Record<string, unknown> }> = [];
      const reviewEvents: Array<Record<string, unknown>> = [];

      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: (_col: string, val: string) => {
                  if (val === mockStranded.source_key) {
                    // Solo existe la versión superseded, no hay activas
                    return Promise.resolve({ data: [mockStranded], error: null });
                  }
                  return {
                    data: [mockStranded],
                    single: () => Promise.resolve({ data: mockStranded, error: null }),
                    error: null
                  };
                }
              }),
              insert: (data: Record<string, unknown>) => {
                insertedQuestions.push(data);
                return Promise.resolve({ error: null });
              },
              update: (patch: Record<string, unknown>) => ({
                eq: (_col: string, val: string) => {
                  updatedQuestions.push({ id: val, patch });
                  return Promise.resolve({ error: null });
                }
              })
            };
          }
          if (table === 'question_options') {
            return {
              select: () => ({
                eq: () => ({
                  order: () => Promise.resolve({ data: mockOptions, error: null })
                })
              }),
              insert: () => Promise.resolve({ error: null })
            };
          }
          if (table === 'review_events') {
            return {
              insert: (data: Record<string, unknown>) => {
                reviewEvents.push(data);
                return Promise.resolve({ error: null });
              }
            };
          }
          if (table === 'verification_checks') {
            return {
              select: () => ({ eq: () => ({ order: () => Promise.resolve({ data: [], error: null }) }) }),
              insert: () => Promise.resolve({ error: null })
            };
          }
          return {
            select: () => ({
              eq: () => Promise.resolve({ data: [], error: null }),
              not: () => ({ data: [], error: null })
            }),
            insert: () => Promise.resolve({ error: null }),
            update: () => ({ eq: () => Promise.resolve({ error: null }) })
          };
        }
      };

      const res = await applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient });
      expect(res.details[0].success).toBe(true);
      expect(res.details[0].action).toBe('restore_superseded');
      expect(res.details[0].finalStatus).toBe('published');
      expect(res.restoredCount).toBe(1);

      // Verificamos que se insertó v4 en draft_ai y luego se publicó
      expect(insertedQuestions.length).toBe(1);
      const newQ = insertedQuestions[0];
      expect(newQ.version).toBe(4);
      expect(newQ.title).toBe('Cáncer HER2+ operado de entrada con ganglios positivos: adyuvancia con doble bloqueo en recursos óptimos');
      expect(newQ.vignette).toContain('Contexto: Recursos óptimos.');

      const pubUpdate = updatedQuestions.find((u) => u.id === newQ.id);
      expect(pubUpdate?.patch.status).toBe('published');

      // Se registraron review_events para ambas versiones
      expect(reviewEvents.some((e) => e.entity_id === newQ.id && e.to_status === 'published')).toBe(true);
      expect(reviewEvents.some((e: { entity_id?: string; note?: string }) => e.entity_id === strandedId && e.note?.includes('Restaurada'))).toBe(true);

      fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    it('rechaza restore_superseded si existe una versión activa en el linaje o no está firmado por coordinador', async () => {
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'restore-reject-'));
      const verdictPath = path.join(tmpDir, 'test-restore-reject.json');

      const strandedId = 'fca0b05c-1e01-4eb5-8eb5-87b19df172bb';
      const mockStranded = {
        id: strandedId,
        version: 3,
        status: 'superseded',
        title: 'HER2+ caso',
        stem: '¿Conducta?',
        source_key: 'her2-temprano/02-casos-ancla.json#11'
      };

      // 1. Sin firma de coordinador
      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'otro-revisor@oncotrainer.local',
          items: [
            {
              id: strandedId,
              entity_type: 'questions',
              action: 'restore_superseded',
              review_note: 'Intento sin firma de coordinador',
              changes: { title: 'Título nuevo' }
            }
          ]
        }),
        'utf8'
      );

      const mockSupabase = {
        from: (table: string) => {
          if (table === 'questions') {
            return {
              select: () => ({
                eq: (_col: string, val: string) => {
                  if (val === mockStranded.source_key) {
                    // Simular que ya existe una versión publicada activa en el linaje
                    return Promise.resolve({
                      data: [mockStranded, { id: 'activa-123', version: 4, status: 'published' }],
                      error: null
                    });
                  }
                  return {
                    data: [mockStranded],
                    single: () => Promise.resolve({ data: mockStranded, error: null }),
                    error: null
                  };
                }
              })
            };
          }
          return { select: () => ({ eq: () => Promise.resolve({ data: [], error: null }) }) };
        }
      };

      await expect(
        applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })
      ).rejects.toThrow(/restore_superseded exige un veredicto firmado por el coordinador/);

      // 2. Con firma de coordinador pero con versión activa en el linaje
      fs.writeFileSync(
        verdictPath,
        JSON.stringify({
          scenario: 'her2-temprano',
          reviewer: 'coordinador-ia@oncotrainer.local',
          items: [
            {
              id: strandedId,
              entity_type: 'questions',
              action: 'restore_superseded',
              review_note: 'Intento con versión activa existente',
              changes: { title: 'Título nuevo' }
            }
          ]
        }),
        'utf8'
      );

      await expect(
        applyVerdict(verdictPath, { supabase: mockSupabase as unknown as SupabaseClient })
      ).rejects.toThrow(/no tiene ninguna versión published ni draft vigente/);

      fs.rmSync(tmpDir, { recursive: true, force: true });
    });
  });
});
