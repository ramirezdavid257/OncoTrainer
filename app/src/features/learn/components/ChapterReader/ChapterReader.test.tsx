import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ChapterReader from './ChapterReader';
import { learnService, type ScenarioRouteData } from '../../services/learnService';
import { practiceService } from '../../../practice/services/practiceService';

vi.mock('../../services/learnService', () => ({
  learnService: {
    getScenarioRoute: vi.fn(),
    completeChapter: vi.fn()
  }
}));

vi.mock('../../../practice/services/practiceService', () => ({
  practiceService: {
    submitAnswer: vi.fn(),
    fetchQuestionFeedback: vi.fn()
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

  it('calcula dinámicamente los nodos parciales del algoritmo según la posición del capítulo', async () => {
    const dynamicRoute = {
      scenario: {
        id: 'scen-tn-temprano',
        slug: 'tn-temprano',
        name: 'Triple Negativo Temprano',
        pathology_name: 'Cáncer de Mama',
        block_name: 'Mama'
      },
      chapters: [
        {
          ...MOCK_ROUTE_DATA.chapters[0],
          id: 'tn-cap-1',
          scenario_id: 'scen-tn-temprano',
          node_ids: ['tn-n1']
        },
        {
          ...MOCK_ROUTE_DATA.chapters[1],
          id: 'tn-cap-2',
          scenario_id: 'scen-tn-temprano',
          node_ids: ['tn-n2']
        }
      ],
      nodes: [
        { id: 'tn-n1', kind: 'start', kicker: 'Inicio', title: 'TN estadio I-III', detail: 'Biopsia', tiers: [1, 3], sort: 1 },
        { id: 'tn-n2', kind: 'outcome', kicker: 'Neoadyuvancia', title: 'KEYNOTE-522', detail: 'Pembrolizumab + QT', tiers: [1], sort: 2 },
        { id: 'tn-n3', kind: 'outcome', kicker: 'Posterior', title: 'Nodo futuro cap 3', detail: 'Olaparib', tiers: [1], sort: 3 }
      ],
      edges: [
        { id: 'e1', from_node: 'tn-n1', to_node: 'tn-n2', label: 'Estadio II-III', tone: 'yes', sort: 1 },
        { id: 'e2', from_node: 'tn-n2', to_node: 'tn-n3', label: 'Residual', tone: 'no', sort: 2 }
      ],
      progress: { total: 2, completed: 0, percentage: 0, is_route_completed: false }
    };

    vi.mocked(learnService.getScenarioRoute).mockResolvedValueOnce(dynamicRoute as unknown as ScenarioRouteData);

    render(<ChapterReader scenarioSlugOrId="tn-temprano" initialChapterPosition={1} />);

    await waitFor(() => {
      expect(screen.getByText('TN estadio I-III')).toBeInTheDocument();
    });

    expect(screen.queryByText('KEYNOTE-522')).not.toBeInTheDocument();
    expect(screen.queryByText('Nodo futuro cap 3')).not.toBeInTheDocument();

    fireEvent.click(screen.getByTestId('stepper-step-2'));

    await waitFor(() => {
      expect(screen.getByText('KEYNOTE-522')).toBeInTheDocument();
    });
    expect(screen.queryByText('Nodo futuro cap 3')).not.toBeInTheDocument();
  });

  it('abre el Sheet lateral al pulsar un fármaco y muestra Cierre de Ruta al completar todos los capítulos', async () => {
    const oneChapterRoute = {
      scenario: MOCK_ROUTE_DATA.scenario,
      chapters: [
        {
          ...MOCK_ROUTE_DATA.chapters[0],
          drugs: [
            {
              id: 'd-1',
              generic_name: 'Trastuzumab',
              brand_name_ref: 'Herceptin',
              mechanism_action: 'Anticuerpo monoclonal anti-HER2 (dominio IV)',
              tier_primary: 3,
              emphasis: true
            }
          ],
          is_completed: true
        }
      ],
      progress: { total: 1, completed: 1, percentage: 100, is_route_completed: true }
    };

    vi.mocked(learnService.getScenarioRoute).mockResolvedValueOnce(oneChapterRoute as unknown as ScenarioRouteData);

    const onPracticeCases = vi.fn();
    render(<ChapterReader scenarioSlugOrId="her2-temprano" onPracticeCases={onPracticeCases} />);

    await waitFor(() => {
      expect(screen.getByText('Trastuzumab')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Trastuzumab'));
    await waitFor(() => {
      expect(screen.getByTestId('drug-detail-sheet')).toBeInTheDocument();
      expect(screen.getByText(/Anticuerpo monoclonal anti-HER2/i)).toBeInTheDocument();
    });

    const closure = screen.getByTestId('route-closure-card');
    expect(closure).toBeInTheDocument();
    fireEvent.click(screen.getByText('Practicar casos de este escenario'));
    expect(onPracticeCases).toHaveBeenCalledTimes(1);
  });

  it('requiere responder las preguntas de control (chapter_check) antes de completar el capítulo y muestra Toast +30 XP', async () => {
    const routeWithCheck = {
      scenario: MOCK_ROUTE_DATA.scenario,
      chapters: [
        {
          ...MOCK_ROUTE_DATA.chapters[0],
          is_completed: false,
          check_questions: [
            {
              question: {
                id: 'chk-q1',
                kind: 'chapter_check',
                scenario_id: 'scen-her2-temprano',
                chapter_id: 'chap-1',
                tier: 1,
                competency: 'treatment_selection',
                difficulty: 1,
                title: 'Control cap 1',
                vignette: null,
                vignette_data: [],
                stem: '¿Cuál fue el hallazgo central de Slamon en 1987?',
                guideline_ref: 'ASCO/CAP HER2',
                is_real_case: false,
                disputed: false,
                version: 1,
                molecular_subtypes: [],
                publication_mode: 'human_approved'
              },
              options: [
                { question_id: 'chk-q1', letter: 'A', body: 'Amplificación de HER2 asociada a peor pronóstico', hint: null },
                { question_id: 'chk-q1', letter: 'B', body: 'Mutación de BRAF en mama', hint: null }
              ]
            }
          ]
        }
      ],
      progress: { total: 1, completed: 0, percentage: 0, is_route_completed: false }
    };

    vi.mocked(learnService.getScenarioRoute).mockResolvedValueOnce(routeWithCheck as unknown as ScenarioRouteData);
    vi.mocked(practiceService.submitAnswer).mockResolvedValueOnce({
      is_correct: true,
      correct_letter: 'A',
      xp_awarded: 5,
      real_outcome: null
    });
    vi.mocked(practiceService.fetchQuestionFeedback).mockResolvedValueOnce({
      question_id: 'chk-q1',
      version: 1,
      rationale: 'La amplificación de ERBB2 predice agresividad y respuesta a terapia dirigida.',
      guideline_ref: 'ASCO/CAP HER2',
      real_outcome: null,
      options: [
        { letter: 'A', body: 'Amplificación de HER2 asociada a peor pronóstico', is_correct: true, explanation: 'Correcto.' },
        { letter: 'B', body: 'Mutación de BRAF en mama', is_correct: false, explanation: 'Incorrecto.' }
      ],
      trials: []
    });

    render(<ChapterReader scenarioSlugOrId="her2-temprano" />);

    await waitFor(() => {
      expect(screen.getByTestId('chapter-check-section')).toBeInTheDocument();
    });

    const completeBtn = screen.getByTestId('complete-chapter-btn');
    expect(completeBtn).toBeDisabled();

    fireEvent.click(screen.getByText('Amplificación de HER2 asociada a peor pronóstico'));
    fireEvent.click(screen.getByRole('button', { name: 'Comprobar respuesta' }));

    await waitFor(() => {
      expect(practiceService.submitAnswer).toHaveBeenCalledWith('chk-q1', 'A', 'chapter');
      expect(screen.getByText(/La amplificación de ERBB2 predice agresividad/i)).toBeInTheDocument();
    });

    expect(completeBtn).not.toBeDisabled();
    fireEvent.click(completeBtn);

    await waitFor(() => {
      expect(learnService.completeChapter).toHaveBeenCalledWith('chap-1');
      expect(screen.getByText('Capítulo completado (+30 XP)')).toBeInTheDocument();
    });
  });
});
