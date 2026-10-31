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
              }
            }),
            update: (payload: Record<string, unknown>) => ({
              eq: (_col: string, _val: string) => {
                if (payload.status === 'published') {
                  publishSpy();
                }
                return { error: null };
              }
            })
          };
        }
        if (table === 'question_options') {
          return {
            select: () => ({
              eq: () => ({
                data: [], // Sin opciones: causará falla de verifySingleQuestion
                error: null
              })
            })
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
});
