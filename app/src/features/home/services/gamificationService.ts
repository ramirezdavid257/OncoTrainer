import { supabase } from '../../../lib/supabase';

export interface UserStatsSummary {
  xpTotal: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  guardPasses: number;
  impactScore: number;
  level: number;
  nextLevelXp: number;
  levelProgressPct: number;
  academicLevel: string;
}

export interface WeekDayStatus {
  label: string;
  dateStr: string;
  active: boolean;
  isToday: boolean;
}

export interface AchievementItem {
  code: string;
  name: string;
  description: string;
  kind: string;
  threshold: number;
  xp_reward: number;
  earned: boolean;
  earnedAt: string | null;
}

export interface ScenarioProgressItem {
  scenarioId: string;
  scenarioSlug: string;
  scenarioName: string;
  chaptersTotal: number;
  chaptersDone: number;
  routeCompleted: boolean;
}

export interface WeaknessItem {
  blockId: string;
  blockName: string;
  competency: string;
  attempts: number;
  correct: number;
  accuracyPct: number;
}

export interface DebateItem {
  questionId: string;
  title: string;
  appealId: string;
  weight: number;
  comments: number;
}

export interface HomeDashboardData {
  stats: UserStatsSummary;
  weekDays: WeekDayStatus[];
  dueFlashcardsCount: number;
  totalFlashcardsCount: number;
  continueScenario: ScenarioProgressItem | null;
  scenarioProgress: ScenarioProgressItem[];
  weaknesses: WeaknessItem[];
  debates: DebateItem[];
  achievements: AchievementItem[];
}

export interface ProfileDashboardData {
  stats: UserStatsSummary;
  scenarioProgress: ScenarioProgressItem[];
  competencies: WeaknessItem[];
  achievements: AchievementItem[];
}

const LEVEL_THRESHOLDS = [0, 100, 250, 500, 850, 1300, 1800, 2400, 3100, 4000];

export function computeXpLevel(xpTotal: number): {
  level: number;
  nextLevelXp: number;
  levelProgressPct: number;
} {
  const safeXp = Math.max(0, xpTotal);
  let level = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (safeXp >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
    } else {
      const prev = LEVEL_THRESHOLDS[i - 1];
      const next = LEVEL_THRESHOLDS[i];
      const pct = Math.min(100, Math.round(((safeXp - prev) / (next - prev)) * 100));
      return { level, nextLevelXp: next, levelProgressPct: pct };
    }
  }
  const extraSteps = Math.floor((safeXp - 4000) / 1000);
  const currentBase = 4000 + extraSteps * 1000;
  const next = currentBase + 1000;
  return {
    level: LEVEL_THRESHOLDS.length + extraSteps,
    nextLevelXp: next,
    levelProgressPct: Math.min(100, Math.round(((safeXp - currentBase) / 1000) * 100))
  };
}

export const COMPETENCY_LABELS: Record<string, string> = {
  treatment_selection: 'Selección terapéutica',
  toxicity_management: 'Manejo de toxicidades',
  dose_adjustment: 'Ajuste de dosis',
  progression_strategy: 'Estrategia en progresión',
  diagnosis_staging: 'Diagnóstico y estadificación',
  pharmacology: 'Farmacología clínica'
};

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function buildWeekConsistencyStrip(
  activeDates: Set<string>,
  lastActiveDate: string | null,
  referenceDate = new Date(),
  currentStreak = 0
): WeekDayStatus[] {
  const labels = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
  const dayOfWeek = referenceDate.getDay(); // 0=Dom..6=Sab
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(referenceDate);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(referenceDate.getDate() + diffToMonday);

  const todayKey = toDateKey(referenceDate);
  if (lastActiveDate) {
    activeDates.add(lastActiveDate);
    if (currentStreak > 1) {
      const [y, m, d] = lastActiveDate.split('-').map(Number);
      if (y && m && d) {
        const base = new Date(y, m - 1, d);
        for (let i = 1; i < Math.min(currentStreak, 7); i++) {
          const prev = new Date(base);
          prev.setDate(base.getDate() - i);
          activeDates.add(toDateKey(prev));
        }
      }
    }
  }

  return labels.map((label, idx) => {
    const dt = new Date(monday);
    dt.setDate(monday.getDate() + idx);
    const key = toDateKey(dt);
    return {
      label,
      dateStr: key,
      active: activeDates.has(key),
      isToday: key === todayKey
    };
  });
}

async function fetchStatsAndAchievements(userId?: string): Promise<{
  stats: UserStatsSummary;
  achievements: AchievementItem[];
  activeDates: Set<string>;
}> {
  let xpTotal = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  let lastActiveDate: string | null = null;
  let guardPasses = 0;
  let impactScore = 0;
  let academicLevel = 'Colaborador Clínico';
  const activeDates = new Set<string>();
  const earnedMap = new Map<string, string>();

  if (userId) {
    try {
      const [statsRes, pubRes, xpRes, uaRes] = await Promise.all([
        supabase.from('user_stats').select('*').eq('user_id', userId).maybeSingle(),
        supabase.from('public_profiles').select('academic_level').eq('id', userId).maybeSingle(),
        supabase
          .from('xp_events')
          .select('created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false })
          .limit(60),
        supabase.from('user_achievements').select('code, earned_at').eq('user_id', userId)
      ]);

      if (statsRes?.data) {
        xpTotal = statsRes.data.xp_total || 0;
        currentStreak = statsRes.data.current_streak || 0;
        longestStreak = statsRes.data.longest_streak || 0;
        lastActiveDate = statsRes.data.last_active_date || null;
        guardPasses = statsRes.data.guard_passes || 0;
        impactScore = statsRes.data.impact_score || 0;
      }

      if (pubRes?.data?.academic_level) {
        academicLevel = pubRes.data.academic_level;
      }

      if (Array.isArray(xpRes?.data)) {
        for (const ev of xpRes.data) {
          if (ev.created_at) {
            activeDates.add(toDateKey(new Date(ev.created_at)));
          }
        }
      }

      if (Array.isArray(uaRes?.data)) {
        for (const ua of uaRes.data) {
          earnedMap.set(ua.code, ua.earned_at);
        }
      }
    } catch {
      // Fallback seguro a valores en cero
    }
  }

  let achievements: AchievementItem[] = [];
  try {
    const achRes = await supabase.from('achievements').select('*').order('sort');
    if (Array.isArray(achRes?.data)) {
      achievements = achRes.data.map((a) => ({
        code: a.code,
        name: a.name,
        description: a.description,
        kind: a.kind,
        threshold: a.threshold,
        xp_reward: a.xp_reward,
        earned: earnedMap.has(a.code),
        earnedAt: earnedMap.get(a.code) || null
      }));
    }
  } catch {
    achievements = [];
  }

  const levelInfo = computeXpLevel(xpTotal);

  return {
    stats: {
      xpTotal,
      currentStreak,
      longestStreak,
      lastActiveDate,
      guardPasses,
      impactScore,
      level: levelInfo.level,
      nextLevelXp: levelInfo.nextLevelXp,
      levelProgressPct: levelInfo.levelProgressPct,
      academicLevel
    },
    achievements,
    activeDates
  };
}

async function fetchScenarioProgressList(): Promise<ScenarioProgressItem[]> {
  try {
    const [spRes, scRes] = await Promise.all([
      supabase.from('scenario_progress').select('*'),
      supabase.from('scenarios').select('id, slug, name, sort').order('sort')
    ]);

    const scMap = new Map<string, { slug: string; name: string }>();
    for (const sc of scRes?.data || []) {
      scMap.set(sc.id, { slug: sc.slug, name: sc.name });
    }

    return (spRes?.data || []).map((row) => {
      const sc = scMap.get(row.scenario_id);
      return {
        scenarioId: row.scenario_id,
        scenarioSlug: sc?.slug || row.scenario_id,
        scenarioName: sc?.name || 'Escenario Clínico',
        chaptersTotal: Number(row.chapters_total || 0),
        chaptersDone: Number(row.chapters_done || 0),
        routeCompleted: Boolean(row.route_completed)
      };
    });
  } catch {
    return [];
  }
}

export const gamificationService = {
  async getHomeDashboard(userId?: string): Promise<HomeDashboardData> {
    const [{ stats, achievements, activeDates }, scenarioProgress] = await Promise.all([
      fetchStatsAndAchievements(userId),
      fetchScenarioProgressList()
    ]);

    const weekDays = buildWeekConsistencyStrip(activeDates, stats.lastActiveDate, new Date(), stats.currentStreak);

    // Repasos de flashcards vencidos hoy
    let dueFlashcardsCount = 0;
    let totalFlashcardsCount = 0;
    try {
      const { data: pubCards } = await supabase
        .from('flashcards')
        .select('id')
        .eq('status', 'published');
      const cards = pubCards || [];
      totalFlashcardsCount = cards.length;

      if (cards.length > 0 && userId) {
        const { data: srs } = await supabase
          .from('srs_cards')
          .select('flashcard_id, due_at')
          .eq('user_id', userId);
        const srsMap = new Map((srs || []).map((s) => [s.flashcard_id, s.due_at]));
        const now = new Date();
        for (const c of cards) {
          const dueAt = srsMap.get(c.id);
          if (!dueAt || new Date(dueAt) <= now) {
            dueFlashcardsCount++;
          }
        }
      } else {
        dueFlashcardsCount = cards.length;
      }
    } catch {
      dueFlashcardsCount = 0;
    }

    // Debilidades y debates activos
    let weaknesses: WeaknessItem[] = [];
    let debates: DebateItem[] = [];
    try {
      const [wRes, dRes] = await Promise.all([
        supabase.from('my_weaknesses').select('*').limit(3),
        supabase.from('debates').select('*').limit(3)
      ]);
      weaknesses = (wRes?.data || []).map((w) => ({
        blockId: w.block_id,
        blockName: w.block_name,
        competency: w.competency,
        attempts: Number(w.attempts || 0),
        correct: Number(w.correct || 0),
        accuracyPct: Number(w.accuracy_pct || 0)
      }));
      debates = (dRes?.data || []).map((d) => ({
        questionId: d.question_id,
        title: d.title || 'Pregunta en disputa',
        appealId: d.appeal_id,
        weight: Number(d.weight || 0),
        comments: Number(d.comments || 0)
      }));
    } catch {
      weaknesses = [];
      debates = [];
    }

    const continueScenario =
      scenarioProgress.find((s) => s.chaptersTotal > 0 && !s.routeCompleted) ||
      scenarioProgress.find((s) => s.chaptersTotal > 0) ||
      null;

    return {
      stats,
      weekDays,
      dueFlashcardsCount,
      totalFlashcardsCount,
      continueScenario,
      scenarioProgress,
      weaknesses,
      debates,
      achievements
    };
  },

  async getProfileDashboard(userId?: string): Promise<ProfileDashboardData> {
    const [{ stats, achievements }, scenarioProgress] = await Promise.all([
      fetchStatsAndAchievements(userId),
      fetchScenarioProgressList()
    ]);

    let competencies: WeaknessItem[] = [];
    try {
      const compRes = await supabase.from('my_competency_stats').select('*');
      competencies = (compRes?.data || []).map((c) => ({
        blockId: c.block_id,
        blockName: c.block_name,
        competency: c.competency,
        attempts: Number(c.attempts || 0),
        correct: Number(c.correct || 0),
        accuracyPct: Number(c.accuracy_pct || 0)
      }));
    } catch {
      competencies = [];
    }

    return {
      stats,
      scenarioProgress,
      competencies,
      achievements
    };
  }
};
