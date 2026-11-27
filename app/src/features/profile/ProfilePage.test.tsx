import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ProfilePage from './ProfilePage';
import { ThemeProvider } from '../../lib/theme/ThemeContext';
import { SoundProvider } from '../../lib/sound/SoundContext';
import { gamificationService } from '../home/services/gamificationService';

const mockUpdateProfile = vi.fn().mockResolvedValue({ error: null });

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 'user-1', email: 'residente@oncotrainer.org' },
    profile: {
      id: 'user-1',
      display_name: 'Dr. Carlos Méndez',
      full_name: 'Carlos Méndez',
      institution: 'Instituto Oncológico',
      country: 'Venezuela',
      specialty: 'Oncología médica',
      role: 'resident',
      residency_year: 3,
      orcid: '0000-0001-2345-6789',
      researchgate_url: '',
      linkedin_url: '',
      x_handle: '@cmendez_onco',
    },
    signOut: vi.fn(),
    updateProfile: mockUpdateProfile,
  }),
}));

vi.mock('../home/services/gamificationService', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../home/services/gamificationService')>();
  return {
    ...actual,
    gamificationService: {
      ...actual.gamificationService,
      getProfileDashboard: vi.fn(),
    },
  };
});

describe('F9 - ProfilePage competencias, logros y enlaces académicos', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  function renderProfile() {
    return render(
      <MemoryRouter>
        <ThemeProvider>
          <SoundProvider>
            <ProfilePage />
          </SoundProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );
  }

  it('renderiza stats reales, competencias, progreso de ruta, logros y guarda enlaces académicos', async () => {
    vi.mocked(gamificationService.getProfileDashboard).mockResolvedValueOnce({
      stats: {
        xpTotal: 640,
        currentStreak: 5,
        longestStreak: 12,
        lastActiveDate: '2026-11-27',
        guardPasses: 1,
        impactScore: 24,
        level: 4,
        nextLevelXp: 850,
        levelProgressPct: 40,
        academicLevel: 'Residente R3',
      },
      scenarioProgress: [
        {
          scenarioId: 'sc-1',
          scenarioSlug: 'mama-tn-temprano',
          scenarioName: 'Mama triple negativo temprano',
          chaptersTotal: 4,
          chaptersDone: 3,
          routeCompleted: false,
        },
      ],
      competencies: [
        {
          blockId: 'blk-1',
          blockName: 'Cáncer de Mama',
          competency: 'treatment_selection',
          attempts: 10,
          correct: 8,
          accuracyPct: 80,
        },
      ],
      achievements: [
        {
          code: 'first_route',
          name: 'Primera Ruta',
          description: 'Completa una ruta completa',
          kind: 'route',
          threshold: 1,
          xp_reward: 100,
          earned: false,
          earnedAt: null,
        },
      ],
    });

    renderProfile();

    await waitFor(() => {
      expect(screen.getByText('640 pts')).toBeInTheDocument();
    });

    expect(screen.getByText('Impacto científico: 24')).toBeInTheDocument();
    expect(screen.getByText('12 d · 1/2')).toBeInTheDocument();
    expect(screen.getByText('Mama triple negativo temprano')).toBeInTheDocument();
    expect(screen.getByText(/Cáncer de Mama · Selección terapéutica/i)).toBeInTheDocument();
    expect(screen.getByText('Primera Ruta')).toBeInTheDocument();

    const orcidInput = screen.getByPlaceholderText('0000-0000-0000-0000');
    fireEvent.change(orcidInput, { target: { value: '0000-0002-9999-1111' } });
    fireEvent.click(screen.getByRole('button', { name: 'Guardar enlaces' }));

    await waitFor(() => {
      expect(mockUpdateProfile).toHaveBeenCalledWith({
        orcid: '0000-0002-9999-1111',
        researchgate_url: null,
        linkedin_url: null,
        x_handle: '@cmendez_onco',
      });
    });
    expect(await screen.findByText('Enlaces actualizados')).toBeInTheDocument();
  });
});
