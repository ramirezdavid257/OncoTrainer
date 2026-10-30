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
});
