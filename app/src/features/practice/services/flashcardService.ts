import { supabase } from '../../../lib/supabase';
import type { FlashcardIntervals } from '../../../design-system/components/Flashcard/Flashcard';

export interface FlashcardItem {
  id: string;
  scenario_id: string | null;
  scenario_name?: string;
  block_id: string | null;
  deck: string;
  front: string;
  back: string;
  detail: string | null;
  status: string;
  due_at?: string;
  interval_days?: number;
  ease?: number;
  repetitions?: number;
  is_due: boolean;
  intervals: FlashcardIntervals;
}

export interface ScenarioDeck {
  scenarioId: string;
  scenarioName: string;
  scenarioSlug?: string;
  totalCards: number;
  dueCards: number;
}

export interface FlashcardDecksOverview {
  decks: ScenarioDeck[];
  totalDueCount: number;
  totalCardsCount: number;
}

/**
 * Calcula los intervalos aproximados para los 4 botones de calificación SM-2
 */
export function calculateNextIntervals(
  intervalDays = 0,
  ease = 2.5,
  repetitions = 0
): FlashcardIntervals {
  const vEase = Math.max(1.3, ease);
  let hardDays: number;
  let goodDays: number;
  let easyDays: number;

  if (repetitions === 0) {
    hardDays = 1;
    goodDays = 1;
    easyDays = 4;
  } else if (repetitions === 1) {
    hardDays = 3;
    goodDays = 6;
    easyDays = 8;
  } else {
    hardDays = Math.max(1, Math.ceil(intervalDays * 1.2));
    goodDays = Math.max(hardDays + 1, Math.ceil(intervalDays * vEase));
    easyDays = Math.max(goodDays + 1, Math.ceil(intervalDays * vEase * 1.3));
  }

  const formatDays = (d: number) => (d === 1 ? '1 día' : `${d} días`);

  return {
    again: '< 10 min',
    hard: formatDays(hardDays),
    good: formatDays(goodDays),
    easy: formatDays(easyDays)
  };
}

export const flashcardService = {
  /**
   * Obtiene todos los mazos por escenario con sus contadores de pendientes y totales
   */
  async fetchFlashcardDecksWithStats(userId?: string): Promise<FlashcardDecksOverview> {
    // 1. Obtener todas las flashcards publicadas
    const { data: flashcards, error: fcErr } = await supabase
      .from('flashcards')
      .select('id, deck, scenario_id, status, scenarios (id, name, slug)')
      .eq('status', 'published');

    if (fcErr) {
      throw new Error(`Error consultando flashcards: ${fcErr.message}`);
    }

    const cards = flashcards || [];

    // 2. Si hay usuario autenticado, consultar sus tarjetas SRS
    let srsMap = new Map<string, { due_at: string; interval_days: number; ease: number; repetitions: number }>();
    if (userId) {
      const { data: srsData, error: srsErr } = await supabase
        .from('srs_cards')
        .select('flashcard_id, due_at, interval_days, ease, repetitions')
        .eq('user_id', userId);

      if (!srsErr && srsData) {
        srsMap = new Map(srsData.map((s) => [s.flashcard_id, s]));
      }
    }

    const now = new Date();
    let totalDueCount = 0;
    const scenarioMap = new Map<string, { name: string; slug: string; total: number; due: number }>();

    for (const c of cards) {
      const srs = srsMap.get(c.id);
      const isDue = !srs || new Date(srs.due_at) <= now;
      if (isDue) totalDueCount++;

      const scId = c.scenario_id || 'transversal';
      const sc = c.scenarios as unknown as { id: string; name: string; slug: string } | null;
      const scName = sc?.name || 'General / Transversal';
      const scSlug = sc?.slug || 'general';

      if (!scenarioMap.has(scId)) {
        scenarioMap.set(scId, { name: scName, slug: scSlug, total: 0, due: 0 });
      }

      const entry = scenarioMap.get(scId)!;
      entry.total++;
      if (isDue) entry.due++;
    }

    const decks: ScenarioDeck[] = Array.from(scenarioMap.entries()).map(([scId, info]) => ({
      scenarioId: scId,
      scenarioName: info.name,
      scenarioSlug: info.slug,
      totalCards: info.total,
      dueCards: info.due
    }));

    // Ordenar: primero los que tienen tarjetas pendientes, luego alfabéticamente
    decks.sort((a, b) => b.dueCards - a.dueCards || a.scenarioName.localeCompare(b.scenarioName));

    return {
      decks,
      totalDueCount,
      totalCardsCount: cards.length
    };
  },

  /**
   * Carga las flashcards para una sesión de repaso (por escenario o todas)
   */
  async fetchFlashcardsForSession(
    scenarioId?: string | null,
    onlyDue = false,
    userId?: string
  ): Promise<FlashcardItem[]> {
    let query = supabase
      .from('flashcards')
      .select('id, block_id, scenario_id, deck, front, back, detail, status, scenarios (name)')
      .eq('status', 'published');

    if (scenarioId && scenarioId !== 'all' && scenarioId !== 'transversal') {
      query = query.eq('scenario_id', scenarioId);
    } else if (scenarioId === 'transversal') {
      query = query.is('scenario_id', null);
    }

    const { data: rawCards, error: fcErr } = await query;
    if (fcErr) {
      throw new Error(`Error cargando flashcards para la sesión: ${fcErr.message}`);
    }

    const cards = rawCards || [];

    // Obtener datos SRS del usuario si existe
    let srsMap = new Map<string, { due_at: string; interval_days: number; ease: number; repetitions: number }>();
    if (userId) {
      const { data: srsData } = await supabase
        .from('srs_cards')
        .select('flashcard_id, due_at, interval_days, ease, repetitions')
        .eq('user_id', userId);

      if (srsData) {
        srsMap = new Map(srsData.map((s) => [s.flashcard_id, s]));
      }
    }

    const now = new Date();
    const items: FlashcardItem[] = [];

    for (const c of cards) {
      const srs = srsMap.get(c.id);
      const isDue = !srs || new Date(srs.due_at) <= now;

      if (onlyDue && !isDue) {
        continue;
      }

      const sc = c.scenarios as unknown as { name: string } | null;
      const intervals = calculateNextIntervals(
        srs?.interval_days ?? 0,
        Number(srs?.ease ?? 2.5),
        srs?.repetitions ?? 0
      );

      items.push({
        id: c.id,
        scenario_id: c.scenario_id,
        scenario_name: sc?.name || 'Oncología Médica',
        block_id: c.block_id,
        deck: c.deck,
        front: c.front,
        back: c.back,
        detail: c.detail,
        status: c.status,
        due_at: srs?.due_at,
        interval_days: srs?.interval_days,
        ease: srs ? Number(srs.ease) : 2.5,
        repetitions: srs?.repetitions,
        is_due: isDue,
        intervals
      });
    }

    return items;
  },

  /**
   * Envía la calificación SM-2 mediante la función RPC `review_flashcard`
   */
  async submitFlashcardReview(
    cardId: string,
    rating: 'again' | 'hard' | 'good' | 'easy'
  ): Promise<{ next_due: string; interval_days: number; ease: number }> {
    const { data, error } = await supabase.rpc('review_flashcard', {
      p_flashcard_id: cardId,
      p_rating: rating
    });

    if (error) {
      throw new Error(`Error en review_flashcard: ${error.message}`);
    }

    const result = Array.isArray(data) ? data[0] : data;
    return {
      next_due: result.next_due,
      interval_days: result.interval_days,
      ease: Number(result.ease)
    };
  }
};
