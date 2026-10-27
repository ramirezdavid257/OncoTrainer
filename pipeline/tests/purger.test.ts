import { describe, it, expect, vi } from 'vitest';
import { purgeJob } from '../src/purger/purger';
import { SupabaseClient } from '@supabase/supabase-js';

describe('F3.2 - Purger (pipeline purge)', () => {
  it('se niega a purgar un trabajo de generación que no está marcado como FIXTURE', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mockSupabase: any = {
      from: vi.fn((table: string) => {
        if (table === 'generation_jobs') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({
              data: { id: 'real-job-id', scope: { origin: 'gen', is_fixture: false } },
              error: null
            })
          };
        }
        return {};
      })
    };

    await expect(
      purgeJob('real-job-id', mockSupabase as unknown as SupabaseClient)
    ).rejects.toThrow(/NO está marcado como FIXTURE/);
  });

  it('purga exitosamente un trabajo marcado como FIXTURE y elimina sus registros asociados', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mockSupabase: any = {
      from: vi.fn((table: string) => {
        if (table === 'generation_jobs') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            delete: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({
              data: { id: 'fixture-job-id', scope: { origin: 'gen', is_fixture: true } },
              error: null
            })
          };
        }
        // questions, route_chapters, flashcards, trials, verification_checks, review_events
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const builder: any = {
          delete: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          in: vi.fn().mockReturnThis(),
          select: vi.fn().mockReturnThis()
        };
        builder.delete = vi.fn(() => builder);
        builder.in = vi.fn(() => Promise.resolve({ data: [{ id: '1' }, { id: '2' }], error: null }));
        builder.eq = vi.fn(() => ({
          ...builder,
          select: vi.fn().mockResolvedValue({ data: [{ id: '1' }, { id: '2' }], error: null }),
          then: (resolve: (val: unknown) => void) => resolve({ data: [{ id: '1' }, { id: '2' }], error: null })
        }));
        builder.select = vi.fn(() => ({
          ...builder,
          eq: vi.fn().mockResolvedValue({ data: [{ id: '1' }, { id: '2' }], error: null }),
          in: vi.fn().mockResolvedValue({ data: [{ id: '1' }, { id: '2' }], error: null }),
          then: (resolve: (val: unknown) => void) => resolve({ data: [{ id: '1' }, { id: '2' }], error: null })
        }));
        return builder;
      })
    };

    const res = await purgeJob('fixture-job-id', mockSupabase as unknown as SupabaseClient);

    expect(res.purgedJob).toBe(true);
    expect(res.purgedQuestions).toBe(2);
    expect(res.purgedChapters).toBe(2);
    expect(res.purgedFlashcards).toBe(2);
    expect(res.purgedTrials).toBe(2);
  });
});
