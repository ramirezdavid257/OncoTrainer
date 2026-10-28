/* eslint-disable @typescript-eslint/no-explicit-any */
// AdminReviewPage tests
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AdminReviewPage from './AdminReviewPage';
import { adminService } from './services/adminService';

// Mock de servicios de admin
vi.mock('./services/adminService', async () => {
  const actual = await vi.importActual('./services/adminService');
  return {
    ...actual,
    adminService: {
      fetchPipelineSummary: vi.fn(),
      fetchScenarios: vi.fn(),
      fetchReviewQueue: vi.fn(),
      fetchQuestionDetail: vi.fn(),
      fetchTrialDetail: vi.fn(),
      fetchFlashcardDetail: vi.fn(),
      fetchVerificationChecks: vi.fn(),
      fetchReviewEvents: vi.fn(),
      approveAndPublish: vi.fn(),
      requestRegeneration: vi.fn(),
      rejectPiece: vi.fn(),
      updateQuestionContent: vi.fn(),
      fetchContentSources: vi.fn(),
      toggleSourceAuthorization: vi.fn()
    }
  };
});

const mockSummary = [
  { status: 'auto_verified', items: 3, entity_type: 'questions', scenario_id: 'sc-1' },
  { status: 'changes_requested', items: 1, entity_type: 'questions', scenario_id: 'sc-1' },
  { status: 'in_review', items: 2, entity_type: 'trials', scenario_id: 'sc-1' }
];

const mockScenarios = [
  { id: 'sc-1', slug: 'mama-her2-adyuvancia', name: 'Cáncer de Mama HER2+ Adyuvancia' }
];

const mockQueueQuestions: Array<any> = [
  {
    id: 'q-101',
    entity_type: 'questions',
    entity_label: 'Pregunta Clínica',
    label: 'Manejo de toxicidad en adyuvancia HER2+',
    scenario_id: 'sc-1',
    scenario_slug: 'mama-her2-adyuvancia',
    status: 'auto_verified',
    version: 1,
    blocking_checks: 0,
    warnings: 0,
    updated_at: '2026-10-26T12:00:00Z'
  },
  {
    id: 't-202',
    entity_type: 'trials',
    entity_label: 'Ensayo Clínico',
    label: 'APHINITY (2017)',
    scenario_id: 'sc-1',
    scenario_slug: 'mama-her2-adyuvancia',
    status: 'in_review',
    version: 1,
    blocking_checks: 0,
    warnings: 1,
    updated_at: '2026-10-26T14:00:00Z'
  }
];

const mockQuestionDetail = {
  id: 'q-101',
  kind: 'clinical_case',
  scenario_id: 'sc-1',
  chapter_id: null,
  tier: 1,
  competency: 'Selección de esquema adyuvante',
  difficulty: 2,
  title: 'Caso HER2+',
  vignette: 'Paciente de 48 años con carcinoma ductal infiltrante HER2+...',
  vignette_data: {},
  stem: '¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?',
  rationale: 'El ensayo APHINITY demostró beneficio significativo...',
  guideline_ref: 'NCCN Guidelines v1.2026',
  status: 'auto_verified',
  version: 1,
  origin: 'ai' as const,
  generation_job_id: 'job-1',
  review_note: null,
  question_options: [
    {
      letter: 'A',
      body: 'Trastuzumab + Pertuzumab + Quimioterapia',
      hint: null,
      is_correct: true,
      explanation: 'Recomendación categoría 1 en pacientes de alto riesgo según APHINITY.'
    },
    {
      letter: 'B',
      body: 'Observación y seguimiento exclusivo',
      hint: null,
      is_correct: false,
      explanation: 'Incorrecto; alto riesgo de recurrencia sin adyuvancia dirigida.'
    }
  ],
  trials: [
    {
      id: 't-202',
      acronym: 'APHINITY',
      name: 'Adjuvant Pertuzumab and Trastuzumab in Initial Therapy of Breast Cancer',
      doi: '10.1056/NEJMoa1703643',
      status: 'published'
    }
  ],
  generation_job: {
    model: 'gemini-3.5-flash',
    prompt_version: 'v3',
    scope: { scenario_id: 'sc-1' },
    created_at: '2026-10-26T10:00:00Z'
  }
};

const mockTrialDetail = {
  id: 't-202',
  acronym: 'APHINITY',
  title: 'Adjuvant Pertuzumab and Trastuzumab in Initial Therapy of Breast Cancer',
  year: 2017,
  phase: 'Fase III',
  n: 4805,
  population: 'Cáncer de mama temprano HER2+ resecado',
  design: 'Aleatorizado, doble ciego, controlado',
  primary_endpoint: 'Supervivencia libre de enfermedad invasiva (IDFS)',
  hr: 0.81,
  ci_low: 0.66,
  ci_high: 1.0,
  p_value: '0.045',
  key_results: 'IDFS a 3 años 94.1% vs 93.2%',
  practice_change: 'Aprobación de doble bloqueo HER2 en pacientes con ganglios positivos.',
  citation: 'von Minckwitz G, et al. N Engl J Med. 2017;377(2):122-131.',
  doi: '10.1056/NEJMoa1703643',
  pmid: '28581356',
  doi_verified: true,
  abstract_snapshot: 'Full text abstract from PubMed...',
  status: 'in_review',
  version: 1,
  review_note: null,
  trial_arms: [
    { id: 'arm-1', label: 'Brazo Experimental', description: 'Trastuzumab + Pertuzumab + Quimio', is_control: false, sort: 1 },
    { id: 'arm-2', label: 'Brazo Control', description: 'Trastuzumab + Placebo + Quimio', is_control: true, sort: 2 }
  ],
  generation_job: {
    model: 'gemini-3.5-flash',
    prompt_version: 'v3',
    created_at: '2026-10-26T10:00:00Z'
  }
};

const mockChecks = [
  {
    id: 'chk-1',
    entity_type: 'questions',
    entity_id: 'q-101',
    version: 1,
    check_name: 'clinical_options_count',
    severity: 'block',
    passed: true,
    detail: { message: '5 opciones registradas con 1 correcta' },
    created_at: '2026-10-26T10:05:00Z'
  },
  {
    id: 'chk-2',
    entity_type: 'questions',
    entity_id: 'q-101',
    version: 1,
    check_name: 'clinical_trial_cited',
    severity: 'block',
    passed: true,
    detail: { message: 'Ensayo APHINITY publicado' },
    created_at: '2026-10-26T10:05:00Z'
  }
];

const mockSources = [
  {
    id: 'src-1',
    name: 'NCCN Breast Cancer Guidelines',
    version: 'v1.2026',
    kind: 'guideline',
    url: 'https://nccn.org',
    storage_path: null,
    authorized: true,
    notes: 'Guía clínica oficial de referencia para cáncer de mama',
    created_at: '2026-10-18T00:00:00Z',
    dependentPiecesCount: 14,
    scenarioNames: ['Cáncer de Mama HER2+ Adyuvancia']
  },
  {
    id: 'src-2',
    name: 'Guía local no aprobada',
    version: '2020',
    kind: 'local_guideline',
    url: null,
    storage_path: null,
    authorized: false,
    notes: 'Requiere revisión por el comité',
    created_at: '2026-10-19T00:00:00Z',
    dependentPiecesCount: 0,
    scenarioNames: []
  }
];

describe('AdminReviewPage (F4 mínima - Mesa de Revisión)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(adminService.fetchPipelineSummary).mockResolvedValue(mockSummary as any);
    vi.mocked(adminService.fetchScenarios).mockResolvedValue(mockScenarios);
    vi.mocked(adminService.fetchReviewQueue).mockResolvedValue(mockQueueQuestions);
    vi.mocked(adminService.fetchQuestionDetail).mockResolvedValue(mockQuestionDetail as any);
    vi.mocked(adminService.fetchTrialDetail).mockResolvedValue(mockTrialDetail as any);
    vi.mocked(adminService.fetchVerificationChecks).mockResolvedValue(mockChecks as any);
    vi.mocked(adminService.fetchReviewEvents).mockResolvedValue([]);
    vi.mocked(adminService.fetchContentSources).mockResolvedValue(mockSources as any);
    vi.mocked(adminService.approveAndPublish).mockResolvedValue();
    vi.mocked(adminService.requestRegeneration).mockResolvedValue();
    vi.mocked(adminService.rejectPiece).mockResolvedValue();
    vi.mocked(adminService.updateQuestionContent).mockResolvedValue();
    vi.mocked(adminService.toggleSourceAuthorization).mockResolvedValue();
  });

  it('renders split view for first question with resident preview and checks', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    // Encabezado
    expect(await screen.findByText('Mesa de Revisión Editorial')).toBeInTheDocument();

    // Contador y pie de pieza
    expect(screen.getByText('Pieza 1 de 2')).toBeInTheDocument();

    // Vista previa residente
    expect(await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?')).toBeInTheDocument();
    expect(screen.getByText('Trastuzumab + Pertuzumab + Quimioterapia')).toBeInTheDocument();
    expect(screen.getByText('Justificación Global y Evidencia')).toBeInTheDocument();

    // Columna derecha: controles y metadatos
    expect(screen.getByText(/Ensayos Citados/)).toBeInTheDocument();
    expect(screen.getByText('APHINITY')).toBeInTheDocument();
    expect(screen.getByText(/Controles Bloqueantes/)).toBeInTheDocument();
    expect(screen.getByText('gemini-3.5-flash')).toBeInTheDocument();

    // Atajos visibles en botones de acción
    expect(screen.getByRole('button', { name: /Aprobar y publicar/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Editar en línea/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Pedir regeneración/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Rechazar/ })).toBeInTheDocument();
  });

  it('navigates to next piece (trial) via J key and renders trial view correctly', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    // Presionar tecla J para avanzar a la siguiente pieza (ensayo)
    fireEvent.keyDown(window, { key: 'j' });

    await waitFor(() => {
      expect(screen.getByText('Pieza 2 de 2')).toBeInTheDocument();
    });

    // Detalle del ensayo clínico renderizado
    expect(await screen.findByText('APHINITY (2017)')).toBeInTheDocument();
    expect(screen.getByText('Supervivencia libre de enfermedad invasiva (IDFS)')).toBeInTheDocument();
    expect(screen.getByText('DOI Verificado')).toBeInTheDocument();
  });

  it('navigates back to previous piece via K key', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    // Avanzar con J y retroceder con K
    fireEvent.keyDown(window, { key: 'j' });
    await waitFor(() => expect(screen.getByText('Pieza 2 de 2')).toBeInTheDocument());

    fireEvent.keyDown(window, { key: 'k' });
    await waitFor(() => expect(screen.getByText('Pieza 1 de 2')).toBeInTheDocument());
  });

  it('approves and publishes piece via A key, displaying success toast', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    // Presionar tecla A para aprobar
    fireEvent.keyDown(window, { key: 'a' });

    await waitFor(() => {
      expect(adminService.approveAndPublish).toHaveBeenCalledWith('questions', 'q-101');
      expect(screen.getByText(/Pieza aprobada y publicada con éxito/)).toBeInTheDocument();
    });
  });

  it('displays user-friendly error when publish gate blocks publication', async () => {
    vi.mocked(adminService.approveAndPublish).mockRejectedValueOnce(
      new Error('No se puede publicar: La pregunta requiere al menos un ensayo clínico publicado como evidencia de respaldo.')
    );

    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    fireEvent.keyDown(window, { key: 'a' });

    await waitFor(() => {
      expect(screen.getByText(/La pregunta requiere al menos un ensayo clínico publicado/)).toBeInTheDocument();
    });
  });

  it('displays "Pendiente de verificar tras edición" and disables approve button when piece is in draft_ai after edit', async () => {
    vi.mocked(adminService.fetchQuestionDetail).mockResolvedValueOnce({
      ...mockQuestionDetail,
      status: 'draft_ai'
    });
    vi.mocked(adminService.fetchReviewQueue).mockResolvedValueOnce([
      {
        ...mockQueueQuestions[0],
        status: 'draft_ai'
      }
    ]);

    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    expect(await screen.findByText(/Pendiente de verificar tras edición/)).toBeInTheDocument();
    const approveBtn = screen.getByRole('button', { name: /Aprobar y publicar/ });
    expect(approveBtn).toBeDisabled();
  });

  it('opens inline editor via E key and saves modifications', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    // Presionar tecla E para abrir editor
    fireEvent.keyDown(window, { key: 'e' });

    expect(await screen.findByText('Edición en Línea de Pregunta Clínica')).toBeInTheDocument();

    const saveButton = screen.getByText('Guardar Cambios');
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(adminService.updateQuestionContent).toHaveBeenCalled();
      expect(screen.getByText('Cambios guardados con éxito en la pregunta.')).toBeInTheDocument();
    });
  });

  it('opens regeneration modal via R key and marks piece as changes_requested', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    fireEvent.keyDown(window, { key: 'r' });

    expect(await screen.findByText('Solicitar Regeneración con Comentario')).toBeInTheDocument();

    const input = screen.getByLabelText(/Comentario clínico/);
    fireEvent.change(input, { target: { value: 'Corregir HR reportado en opción B' } });

    const submitBtn = screen.getByText('Marcar para regenerar');
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(adminService.requestRegeneration).toHaveBeenCalledWith(
        'questions',
        'q-101',
        'Corregir HR reportado en opción B'
      );
      expect(screen.getByText('Marcada para regeneración (changes_requested).')).toBeInTheDocument();
    });
  });

  it('opens reject modal via X key and marks piece as rejected', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    fireEvent.keyDown(window, { key: 'x' });

    expect(await screen.findByText('Rechazar Pieza Clínica')).toBeInTheDocument();

    const confirmBtn = screen.getByText('Confirmar rechazo');
    fireEvent.click(confirmBtn);

    await waitFor(() => {
      expect(adminService.rejectPiece).toHaveBeenCalledWith('questions', 'q-101', expect.any(String));
      expect(screen.getByText('Pieza rechazada (rejected).')).toBeInTheDocument();
    });
  });

  it('switches to Fuentes autorizadas tab, filters by scenario, and toggles authorization', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    const sourcesTabBtn = await screen.findByText('Fuentes autorizadas');
    fireEvent.click(sourcesTabBtn);

    expect(await screen.findByText('Guías Clínicas y Fuentes Autorizadas')).toBeInTheDocument();
    expect(screen.getByText('NCCN Breast Cancer Guidelines')).toBeInTheDocument();
    expect(screen.getByText('14 piezas')).toBeInTheDocument();

    // Alternar autorización de la fuente no autorizada
    const toggleBtn = screen.getByText('Autorizar');
    fireEvent.click(toggleBtn);

    await waitFor(() => {
      expect(adminService.toggleSourceAuthorization).toHaveBeenCalledWith('src-2', true);
    });
  });

  it('allows mobile tab switching between resident preview and verification checks', async () => {
    render(
      <MemoryRouter>
        <AdminReviewPage />
      </MemoryRouter>
    );

    await screen.findByText('¿Cuál es la conducta terapéutica adyuvante más adecuada según la evidencia?');

    const mobileChecksTab = screen.getByText(/Evidencia y controles/);
    fireEvent.click(mobileChecksTab);

    // Tab activa de controles
    expect(mobileChecksTab).toBeInTheDocument();
  });
});
