import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import HomePage from './HomePage';
import { ThemeProvider } from '../../lib/theme/ThemeContext';
import { SoundProvider } from '../../lib/sound/SoundContext';
import { gamificationService } from './services/gamificationService';

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 'user-1', email: 'residente@oncotrainer.org' },
    profile: {
      id: 'user-1',
      display_name: 'Dra. Sofía Rojas',
      full_name: 'Sofía Rojas',
      institution: 'Hospital Universitario',
      role: 'resident',
    },
  }),
}));

vi.mock('./services/gamificationService', async (importOriginal) => {
  const actual = await importOriginal<typeof import('./services/gamificationService')>();
  return {
    ...actual,
    gamificationService: {
      ...actual.gamificationService,
      getHomeDashboard: vi.fn(),
    },
  };
});

describe('F9 - HomePage gamificación y panel clínico', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  function renderPage() {
    return render(
      <MemoryRouter>
        <ThemeProvider>
          <SoundProvider>
            <HomePage />
          </SoundProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );
  }

  it('muestra estado vacío cuando no hay actividad registrada aún', async () => {
    vi.mocked(gamificationService.getHomeDashboard).mockResolvedValueOnce({
      stats: {
        xpTotal: 0,
        currentStreak: 0,
        longestStreak: 0,
        lastActiveDate: null,
        guardPasses: 0,
        impactScore: 0,
        level: 1,
        nextLevelXp: 100,
        levelProgressPct: 0,
        academicLevel: 'Residente R1',
      },
      weekDays: [
        { label: 'L', dateStr: '2026-11-23', active: false, isToday: false },
        { label: 'M', dateStr: '2026-11-24', active: false, isToday: false },
        { label: 'X', dateStr: '2026-11-25', active: false, isToday: false },
        { label: 'J', dateStr: '2026-11-26', active: false, isToday: false },
        { label: 'V', dateStr: '2026-11-27', active: false, isToday: true },
        { label: 'S', dateStr: '2026-11-28', active: false, isToday: false },
        { label: 'D', dateStr: '2026-11-29', active: false, isToday: false },
      ],
      dueFlashcardsCount: 0,
      totalFlashcardsCount: 0,
      continueScenario: null,
      scenarioProgress: [],
      weaknesses: [],
      debates: [],
      achievements: [],
    });

    renderPage();

    expect(await screen.findByText('Tu panel clínico está listo')).toBeInTheDocument();
    expect(screen.getByText('Hola, Dra. Sofía Rojas')).toBeInTheDocument();
    expect(screen.getByLabelText('Consistencia semanal')).toBeInTheDocument();
    expect(screen.getByText('Pase de guardia: 0/2')).toBeInTheDocument();
  });

  it('muestra XP real, racha, flashcards pendientes, continuar ruta, debilidades y logros', async () => {
    vi.mocked(gamificationService.getHomeDashboard).mockResolvedValueOnce({
      stats: {
        xpTotal: 320,
        currentStreak: 4,
        longestStreak: 7,
        lastActiveDate: '2026-11-27',
        guardPasses: 2,
        impactScore: 15,
        level: 3,
        nextLevelXp: 500,
        levelProgressPct: 28,
        academicLevel: 'Residente R2',
      },
      weekDays: [
        { label: 'L', dateStr: '2026-11-23', active: true, isToday: false },
        { label: 'M', dateStr: '2026-11-24', active: true, isToday: false },
        { label: 'X', dateStr: '2026-11-25', active: true, isToday: false },
        { label: 'J', dateStr: '2026-11-26', active: true, isToday: false },
        { label: 'V', dateStr: '2026-11-27', active: false, isToday: true },
        { label: 'S', dateStr: '2026-11-28', active: false, isToday: false },
        { label: 'D', dateStr: '2026-11-29', active: false, isToday: false },
      ],
      dueFlashcardsCount: 8,
      totalFlashcardsCount: 20,
      continueScenario: {
        scenarioId: 'sc-1',
        scenarioSlug: 'mama-her2-metastasico',
        scenarioName: 'Cáncer de mama HER2+ metastásico',
        chaptersTotal: 5,
        chaptersDone: 2,
        routeCompleted: false,
      },
      scenarioProgress: [],
      weaknesses: [
        {
          blockId: 'blk-1',
          blockName: 'Cáncer de Mama',
          competency: 'toxicity_management',
          attempts: 6,
          correct: 2,
          accuracyPct: 33,
        },
      ],
      debates: [
        {
          questionId: 'q-1',
          title: 'Secuencia en 2L tras T-DXd',
          appealId: 'app-1',
          weight: 3,
          comments: 2,
        },
      ],
      achievements: [
        {
          code: 'streak_7',
          name: 'Constancia de 7 días',
          description: 'Siete días seguidos de estudio',
          kind: 'streak',
          threshold: 7,
          xp_reward: 50,
          earned: true,
          earnedAt: '2026-11-26T12:00:00Z',
        },
      ],
    });

    renderPage();

    await waitFor(() => {
      expect(screen.getByText('320 pts')).toBeInTheDocument();
    });
    expect(screen.getByText('Pase de guardia: 2/2')).toBeInTheDocument();
    expect(screen.getByText('Tienes 8 flashcards para hoy')).toBeInTheDocument();
    expect(screen.getByText('Cáncer de mama HER2+ metastásico')).toBeInTheDocument();
    expect(screen.getByText('Áreas prioritarias de refuerzo')).toBeInTheDocument();
    expect(screen.getByText('Debates clínicos abiertos')).toBeInTheDocument();
    expect(screen.getByText('Logros clínicos (1/1)')).toBeInTheDocument();
  });
});
