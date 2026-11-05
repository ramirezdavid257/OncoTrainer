import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import LearnPage from './LearnPage';
import { learnService, type ScenarioRouteData } from './services/learnService';

vi.mock('./services/learnService', () => ({
  learnService: {
    getCatalog: vi.fn(),
    getScenarioRoute: vi.fn(),
    completeChapter: vi.fn()
  }
}));

const MOCK_CATALOG = [
  {
    id: 'scen-her2-temprano',
    slug: 'her2-temprano',
    name: 'Carcinoma HER2+ Temprano',
    pathology_id: 'path-breast',
    pathology_name: 'Cáncer de Mama',
    block_id: 'block-mama',
    block_name: 'Mama',
    chapters_total: 5,
    chapters_completed: 1,
    is_completed: false
  },
  {
    id: 'scen-her2-metastasico',
    slug: 'her2-metastasico',
    name: 'Carcinoma HER2+ Metastásico',
    pathology_id: 'path-breast',
    pathology_name: 'Cáncer de Mama',
    block_id: 'block-mama',
    block_name: 'Mama',
    chapters_total: 0,
    chapters_completed: 0,
    is_completed: false
  }
];

const MOCK_ROUTE_DATA = {
  scenario: {
    id: 'scen-her2-temprano',
    slug: 'her2-temprano',
    name: 'Carcinoma HER2+ Temprano',
    pathology_name: 'Cáncer de Mama',
    block_name: 'Mama'
  },
  chapters: [
    {
      id: 'chap-1',
      scenario_id: 'scen-her2-temprano',
      position: 1,
      title: 'Capítulo 1: Biología y diagnóstico',
      narrative: 'Narrativa del capítulo 1.',
      paradigm_shift: 'Cambio de estándar 1',
      reading_minutes: 4,
      status: 'published' as const,
      version: 1,
      origin: 'ai' as const,
      trials: [],
      drugs: [],
      is_completed: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ],
  progress: {
    total: 1,
    completed: 1,
    percentage: 100,
    is_route_completed: true
  }
};

describe('LearnPage (F5.1)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(learnService.getCatalog).mockResolvedValue(MOCK_CATALOG);
    vi.mocked(learnService.getScenarioRoute).mockResolvedValue(MOCK_ROUTE_DATA as unknown as ScenarioRouteData);
  });

  it('renderiza el catálogo de rutas con escenarios y progreso', async () => {
    render(
      <MemoryRouter>
        <LearnPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Rutas de Decisión Oncológica')).toBeInTheDocument();
    });

    expect(screen.getByText('Carcinoma HER2+ Temprano')).toBeInTheDocument();
    expect(screen.getByText('Carcinoma HER2+ Metastásico')).toBeInTheDocument();
    expect(screen.getByText('5 Capítulos')).toBeInTheDocument();
    expect(screen.getByText('Próximamente')).toBeInTheDocument();
  });

  it('permite abrir la Ruta de capítulos (F5.3) y regresar al catálogo', async () => {
    render(
      <MemoryRouter>
        <LearnPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('start-route-btn-her2-temprano')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('start-route-btn-her2-temprano'));

    await waitFor(() => {
      expect(screen.getByTestId('chapter-reader')).toBeInTheDocument();
    });

    // Regresar al catálogo
    const backBtn = screen.getByTestId('back-to-catalog-btn');
    fireEvent.click(backBtn);

    await waitFor(() => {
      expect(screen.getByTestId('learn-catalog')).toBeInTheDocument();
    });
  });

  it('permite ver el Algoritmo Completo (F5.2) con selector de Tier', async () => {
    render(
      <MemoryRouter>
        <LearnPage />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('view-algo-btn-her2-temprano')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByTestId('view-algo-btn-her2-temprano'));

    await waitFor(() => {
      expect(screen.getByTestId('full-algorithm-view')).toBeInTheDocument();
      expect(screen.getByText(/Algoritmo Global de Manejo/i)).toBeInTheDocument();
    });
  });
});
