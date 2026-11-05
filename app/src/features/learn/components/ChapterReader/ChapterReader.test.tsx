import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ChapterReader from './ChapterReader';
import { learnService, type ScenarioRouteData } from '../../services/learnService';

vi.mock('../../services/learnService', () => ({
  learnService: {
    getScenarioRoute: vi.fn(),
    completeChapter: vi.fn()
  }
}));

const MOCK_ROUTE_DATA = {
  scenario: {
    id: 'scen-her2-temprano',
    slug: 'her2-temprano',
    name: 'HER2+ Temprano',
    pathology_name: 'Cáncer de Mama',
    block_name: 'Mama'
  },
  chapters: [
    {
      id: 'chap-1',
      scenario_id: 'scen-her2-temprano',
      position: 1,
      title: 'La era de la amplificación de HER2: Biología y diagnóstico',
      era: '1987–2000',
      narrative: 'En 1987, Slamon y colaboradores demostraron la amplificación del gen HER2.',
      paradigm_shift: 'HER2 pasó de biomarcador infausto a diana accionable.',
      reading_minutes: 4,
      status: 'published' as const,
      version: 1,
      origin: 'ai' as const,
      trials: [],
      drugs: [{ id: 'd-1', generic_name: 'Trastuzumab', emphasis: true }],
      is_completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      id: 'chap-2',
      scenario_id: 'scen-her2-temprano',
      position: 2,
      title: 'La revolución adyuvante: Trastuzumab en HERA y NSABP B-31',
      era: '2005–2010',
      narrative: 'En 2005 se publicaron los resultados que transformaron el pronóstico.',
      paradigm_shift: '12 meses de trastuzumab redujeron recurrencia en un tercio.',
      reading_minutes: 5,
      status: 'published' as const,
      version: 1,
      origin: 'ai' as const,
      trials: [],
      drugs: [{ id: 'd-1', generic_name: 'Trastuzumab' }],
      is_completed: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ],
  progress: {
    total: 2,
    completed: 0,
    percentage: 0,
    is_route_completed: false
  }
};

describe('ChapterReader (F5.3)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(learnService.getScenarioRoute).mockResolvedValue(MOCK_ROUTE_DATA as unknown as ScenarioRouteData);
    vi.mocked(learnService.completeChapter).mockResolvedValue(true);
  });

  it('muestra estado de carga mientras obtiene los datos del capítulo', () => {
    render(<ChapterReader scenarioSlugOrId="her2-temprano" />);
    expect(screen.getByTestId('chapter-reader-loading')).toBeInTheDocument();
  });

  it('renderiza el capítulo inicial, narrativa y bloque de paradigma', async () => {
    render(<ChapterReader scenarioSlugOrId="her2-temprano" initialChapterPosition={1} />);

    await waitFor(() => {
      expect(screen.queryByTestId('chapter-reader-loading')).not.toBeInTheDocument();
    });

    expect(screen.getByText(/La era de la amplificación de HER2/i)).toBeInTheDocument();
    expect(screen.getByText(/En 1987, Slamon y colaboradores/i)).toBeInTheDocument();
    expect(screen.getByText(/HER2 pasó de biomarcador infausto a diana accionable/i)).toBeInTheDocument();
    expect(screen.getByText(/4 min de lectura/i)).toBeInTheDocument();
    expect(screen.getByText('Era: 1987–2000')).toBeInTheDocument();
  });

  it('permite cambiar de capítulo mediante el Stepper y actualiza el contenido', async () => {
    render(<ChapterReader scenarioSlugOrId="her2-temprano" initialChapterPosition={1} />);

    await waitFor(() => {
      expect(screen.getByText(/La era de la amplificación de HER2/i)).toBeInTheDocument();
    });

    const step2Btn = screen.getByTestId('stepper-step-2');
    fireEvent.click(step2Btn);

    await waitFor(() => {
      expect(screen.getByText(/La revolución adyuvante: Trastuzumab/i)).toBeInTheDocument();
      expect(screen.getByText(/12 meses de trastuzumab redujeron recurrencia/i)).toBeInTheDocument();
    });
  });

  it('permite completar el capítulo con recompensa de +30 XP', async () => {
    render(<ChapterReader scenarioSlugOrId="her2-temprano" initialChapterPosition={1} />);

    await waitFor(() => {
      expect(screen.getByTestId('complete-chapter-btn')).toBeInTheDocument();
    });

    const completeBtn = screen.getByTestId('complete-chapter-btn');
    fireEvent.click(completeBtn);

    await waitFor(() => {
      expect(learnService.completeChapter).toHaveBeenCalledWith('chap-1');
      expect(screen.getByTestId('chapter-completed-badge')).toBeInTheDocument();
    });
  });
});
