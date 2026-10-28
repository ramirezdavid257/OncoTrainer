import { describe, it, expect } from 'vitest';
import { purgeJob, purgeAllFixtures, failStaleRunningJobs } from '../src/purger/purger';
import { SupabaseClient } from '@supabase/supabase-js';

// In-memory mock de Supabase para pruebas precisas de relaciones y borrado en cascada
function createMockSupabase(initialStore: Record<string, Record<string, unknown>[]>) {
  const store: Record<string, Record<string, unknown>[]> = {};
  for (const [table, rows] of Object.entries(initialStore)) {
    store[table] = rows.map((r) => ({ ...r }));
  }

  const getTable = (tableName: string) => {
    if (!store[tableName]) store[tableName] = [];
    return store[tableName];
  };

  const client = {
    from: (table: string) => {
      let currentRows = [...getTable(table)];
      let isDelete = false;
      let isUpdate = false;
      let updatePatch: Record<string, unknown> | null = null;
      let selectedCols: string[] | null = null;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const builder: any = {
        select: (cols = '*') => {
          if (cols !== '*') {
            selectedCols = cols.split(',').map((c) => c.trim());
          }
          return builder;
        },
        eq: (col: string, val: unknown) => {
          currentRows = currentRows.filter((r) => r[col] === val);
          return builder;
        },
        lt: (col: string, val: string | number) => {
          currentRows = currentRows.filter((r) => {
            const v = r[col];
            if (typeof v === 'string' && typeof val === 'string') {
              return v < val;
            }
            return Number(v) < Number(val);
          });
          return builder;
        },
        gt: (col: string, val: string | number) => {
          currentRows = currentRows.filter((r) => {
            const v = r[col];
            if (typeof v === 'string' && typeof val === 'string') {
              return v > val;
            }
            return Number(v) > Number(val);
          });
          return builder;
        },
        in: (col: string, vals: unknown[]) => {
          const set = new Set(vals);
          currentRows = currentRows.filter((r) => set.has(r[col]));
          return builder;
        },
        delete: () => {
          isDelete = true;
          return builder;
        },
        update: (patch: Record<string, unknown>) => {
          isUpdate = true;
          updatePatch = patch;
          return builder;
        },
        maybeSingle: async () => {
          const res = await builder.then((r: unknown) => r as { data: unknown; error: unknown });
          const rows = res.data as unknown[];
          return { data: rows && rows.length > 0 ? rows[0] : null, error: null };
        },
        single: async () => {
          const res = await builder.then((r: unknown) => r as { data: unknown; error: unknown });
          const rows = res.data as unknown[];
          return { data: rows && rows.length > 0 ? rows[0] : null, error: null };
        },
        then: (resolve: (val: { data: unknown; error: unknown }) => void) => {
          if (isDelete) {
            const idsToDelete = new Set(currentRows.map((r) => r.id ?? r.question_id ?? r.chapter_id ?? r.trial_id));
            const col = currentRows[0]?.id !== undefined ? 'id' : Object.keys(currentRows[0] || {})[0];
            const tableList = getTable(table);
            store[table] = tableList.filter((r) => !idsToDelete.has(r[col]));
            return resolve({ data: currentRows, error: null });
          }

          if (isUpdate && updatePatch) {
            const matchedIds = new Set(currentRows.map((r) => r.id));
            const tableList = getTable(table);
            for (const r of tableList) {
              if (matchedIds.has(r.id)) {
                Object.assign(r, updatePatch);
              }
            }
            return resolve({ data: currentRows, error: null });
          }

          let result = currentRows;
          if (selectedCols) {
            result = currentRows.map((r) => {
              const obj: Record<string, unknown> = {};
              for (const col of selectedCols!) {
                obj[col] = r[col];
              }
              return obj;
            });
          }

          return resolve({ data: result, error: null });
        }
      };

      return builder;
    }
  };

  return { client: client as unknown as SupabaseClient, store };
}

describe('F3.2 - Purger (pipeline purge y limpieza de base)', () => {
  it('se niega a purgar un trabajo de generación que no está marcado como FIXTURE', async () => {
    const { client } = createMockSupabase({
      generation_jobs: [
        { id: 'real-job-id', scope: { origin: 'gen', is_fixture: false }, status: 'done', created_at: new Date().toISOString() }
      ]
    });

    await expect(purgeJob('real-job-id', {}, client)).rejects.toThrow(/NO está marcado como FIXTURE/);
  });

  it('failStaleRunningJobs pasa a failed los trabajos atascados en running por más de 1 hora', async () => {
    const now = Date.now();
    const twoHoursAgo = new Date(now - 2 * 3600 * 1000).toISOString();
    const fiveMinutesAgo = new Date(now - 5 * 60 * 1000).toISOString();

    const { client, store } = createMockSupabase({
      generation_jobs: [
        { id: 'stale-running-job', status: 'running', created_at: twoHoursAgo },
        { id: 'fresh-running-job', status: 'running', created_at: fiveMinutesAgo }
      ]
    });

    const failed = await failStaleRunningJobs(client);
    expect(failed).toEqual(['stale-running-job']);

    const stale = store.generation_jobs.find((j) => j.id === 'stale-running-job');
    expect(stale?.status).toBe('failed');
    expect(stale?.error).toMatch(/más de 1 hora/);

    const fresh = store.generation_jobs.find((j) => j.id === 'fresh-running-job');
    expect(fresh?.status).toBe('running');
  });

  it('fixture -> regen -> purge deja 0 filas en todas las tablas involucradas y conserva taxonomía', async () => {
    const { client, store } = createMockSupabase({
      generation_jobs: [
        {
          id: 'job-orig',
          scope: { tier: 1, is_fixture: true, scenario_slug: 'her2-temprano' },
          status: 'done',
          created_at: '2026-10-27T10:00:00Z',
          regenerate_of: null
        },
        {
          id: 'job-regen',
          scope: { tier: 1, is_fixture: true, regenerated_from: 'q-orig' },
          status: 'done',
          created_at: '2026-10-27T10:20:00Z',
          regenerate_of: 'q-orig'
        }
      ],
      questions: [
        {
          id: 'q-orig',
          generation_job_id: 'job-orig',
          chapter_id: 'ch-fixture',
          stem: 'Pregunta v1',
          status: 'changes_requested'
        },
        {
          id: 'q-regen',
          generation_job_id: 'job-regen',
          chapter_id: 'ch-fixture',
          stem: 'Pregunta v2 regenerada',
          status: 'auto_verified'
        }
      ],
      question_options: [
        { id: 'opt-1', question_id: 'q-orig', letter: 'A' },
        { id: 'opt-2', question_id: 'q-orig', letter: 'B' },
        { id: 'opt-3', question_id: 'q-regen', letter: 'A' },
        { id: 'opt-4', question_id: 'q-regen', letter: 'B' }
      ],
      route_chapters: [
        {
          id: 'ch-fixture',
          title: 'Capítulo Inicial del Escenario (FIXTURE)',
          generation_job_id: null,
          status: 'draft_ai'
        }
      ],
      verification_checks: [
        { id: 101, entity_type: 'questions', entity_id: 'q-orig' },
        { id: 102, entity_type: 'questions', entity_id: 'q-regen' },
        { id: 103, entity_type: 'questions', entity_id: 'orphaned-q-id' }
      ],
      review_events: [
        { id: 201, entity_type: 'questions', entity_id: 'q-orig' },
        { id: 202, entity_type: 'questions', entity_id: 'q-regen' },
        { id: 203, entity_type: 'questions', entity_id: 'orphaned-q-id' },
        { id: 204, entity_type: 'route_chapters', entity_id: 'ch-fixture' },
        // Taxonomía real protegida
        { id: 301, entity_type: 'blocks', entity_id: 'block-1' },
        { id: 302, entity_type: 'pathologies', entity_id: 'her2-positivo-id' },
        { id: 303, entity_type: 'scenarios', entity_id: 'her2-temprano-id' }
      ]
    });

    const res = await purgeAllFixtures({}, client);

    expect(res.purgedJobsCount).toBe(2);
    expect(res.purgedQuestions).toBe(2);
    expect(res.purgedChapters).toBe(1);
    expect(res.purgedOptions).toBe(4);
    expect(res.purgedChecks).toBe(3);
    expect(res.purgedEvents).toBe(4); // 201, 202, 203, 204

    // Verificar que todas las tablas de contenido fixture quedaron en 0 filas
    expect(store.generation_jobs.length).toBe(0);
    expect(store.questions.length).toBe(0);
    expect(store.question_options.length).toBe(0);
    expect(store.route_chapters.length).toBe(0);
    expect(store.verification_checks.length).toBe(0);

    // Los eventos de bloques, patologías y escenarios NUNCA se borran
    expect(store.review_events.length).toBe(3);
    const remainingTypes = store.review_events.map((e) => e.entity_type);
    expect(remainingTypes).toEqual(['blocks', 'pathologies', 'scenarios']);
  });

  it('soporta simulación con --dry-run sin eliminar datos en la base', async () => {
    const { client, store } = createMockSupabase({
      generation_jobs: [
        { id: 'job-1', scope: { is_fixture: true }, status: 'done', created_at: '2026-10-27T10:00:00Z' }
      ],
      questions: [
        { id: 'q-1', generation_job_id: 'job-1', stem: 'Pregunta' }
      ],
      question_options: [
        { id: 'o-1', question_id: 'q-1', letter: 'A' }
      ]
    });

    const res = await purgeAllFixtures({ dryRun: true }, client);

    expect(res.dryRun).toBe(true);
    expect(res.purgedJobsCount).toBe(1);
    expect(res.purgedQuestions).toBe(1);
    expect(res.purgedOptions).toBe(1);

    // Los datos NO fueron modificados
    expect(store.generation_jobs.length).toBe(1);
    expect(store.questions.length).toBe(1);
    expect(store.question_options.length).toBe(1);
  });
});
