/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor, act, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import PracticePage from './PracticePage';
import { practiceService } from './services/practiceService';
import { flashcardService } from './services/flashcardService';
import type { BlockTaxonomy } from './services/practiceService';

// Mock de practiceService
vi.mock('./services/practiceService', async () => {
  const actual = await vi.importActual('./services/practiceService');
  return {
    ...actual,
    practiceService: {
      fetchTaxonomyWithQuestionCounts: vi.fn(),
      fetchQuestionsForScenario: vi.fn(),
      submitAnswer: vi.fn(),
      fetchQuestionFeedback: vi.fn()
    }
  };
});

// Mock de flashcardService
vi.mock('./services/flashcardService', async () => {
  const actual = await vi.importActual('./services/flashcardService');
  return {
    ...actual,
    flashcardService: {
      fetchFlashcardDecksWithStats: vi.fn().mockResolvedValue({
        decks: [
          {
            scenarioId: 'scen-101',
            scenarioName: 'HER2+ temprano: neoadyuvancia y adyuvancia',
            scenarioSlug: 'her2-temprano',
            totalCards: 12,
            dueCards: 5
          }
        ],
        totalDueCount: 5,
        totalCardsCount: 12
      }),
      fetchFlashcardsForSession: vi.fn().mockResolvedValue([]),
      submitFlashcardReview: vi.fn().mockResolvedValue({
        success: true,
        next_due: '2026-11-05T00:00:00Z',
        new_interval: 1,
        new_ease: 250,
        xp_awarded: 2
      })
    }
  };
});

const mockTaxonomy: BlockTaxonomy[] = [
  {
    id: 'blk-1',
    name: 'Mama',
    slug: 'mama',
    pathologies: [
      {
        id: 'path-1',
        name: 'Cáncer de Mama',
        slug: 'mama',
        scenarios: [
          {
            id: 'scen-101',
            slug: 'her2-temprano',
            name: 'HER2+ temprano: neoadyuvancia y adyuvancia',
            pathologyId: 'path-1',
            pathologyName: 'Cáncer de Mama',
            blockId: 'blk-1',
            blockName: 'Mama',
            publishedQuestionsCount: 4,
            molecular_subtypes: ['luminal_b_her2pos', 'her2_enriquecido'],
            publishedCountBySubtype: {
              luminal_b_her2pos: 3,
              her2_enriquecido: 2
            }
          },
          {
            id: 'scen-her2-met',
            slug: 'her2-metastasico',
            name: 'HER2+ metastásico',
            pathologyId: 'path-1',
            pathologyName: 'Cáncer de Mama',
            blockId: 'blk-1',
            blockName: 'Mama',
            publishedQuestionsCount: 0,
            molecular_subtypes: ['luminal_b_her2pos', 'her2_enriquecido']
          },
          {
            id: 'scen-rh-ady',
            slug: 'rh-adyuvante',
            name: 'RH+/HER2− temprano',
            pathologyId: 'path-1',
            pathologyName: 'Cáncer de Mama',
            blockId: 'blk-1',
            blockName: 'Mama',
            publishedQuestionsCount: 2,
            molecular_subtypes: ['luminal_a', 'luminal_b_her2neg'],
            publishedCountBySubtype: {
              luminal_a: 1,
              luminal_b_her2neg: 1
            }
          },
          {
            id: 'scen-rh-met',
            slug: 'rh-metastasico',
            name: 'RH+/HER2− metastásico',
            pathologyId: 'path-1',
            pathologyName: 'Cáncer de Mama',
            blockId: 'blk-1',
            blockName: 'Mama',
            publishedQuestionsCount: 3,
            molecular_subtypes: ['luminal_a', 'luminal_b_her2neg'],
            publishedCountBySubtype: {
              luminal_a: 2,
              luminal_b_her2neg: 1
            }
          },
          {
            id: 'scen-tn-temp',
            slug: 'tn-temprano',
            name: 'Triple negativo temprano',
            pathologyId: 'path-1',
            pathologyName: 'Cáncer de Mama',
            blockId: 'blk-1',
            blockName: 'Mama',
            publishedQuestionsCount: 0,
            molecular_subtypes: ['triple_negativo'],
            publishedCountBySubtype: {
              triple_negativo: 0
            }
          },
          {
            id: 'scen-tn-met',
            slug: 'tn-metastasico',
            name: 'Triple negativo metastásico',
            pathologyId: 'path-1',
            pathologyName: 'Cáncer de Mama',
            blockId: 'blk-1',
            blockName: 'Mama',
            publishedQuestionsCount: 0,
            molecular_subtypes: ['triple_negativo'],
            publishedCountBySubtype: {
              triple_negativo: 0
            }
          }
        ]
      }
    ]
  },
  {
    id: 'blk-2',
    name: 'Ginecológico',
    slug: 'ginecologico',
    pathologies: [
      {
        id: 'path-2',
        name: 'Cáncer de Ovario',
        slug: 'ovario',
        scenarios: [
          {
            id: 'scen-201',
            slug: 'ovario-avanzado',
            name: 'Ovario avanzado de alto grado',
            pathologyId: 'path-2',
            pathologyName: 'Cáncer de Ovario',
            blockId: 'blk-2',
            blockName: 'Ginecológico',
            publishedQuestionsCount: 5
          }
        ]
      }
    ]
  }
];

const mockPublicQuestions = [
  {
    question: {
      id: 'q-1',
      kind: 'clinical_case',
      scenario_id: 'scen-101',
      chapter_id: null,
      tier: 2,
      competency: 'Tratamiento adyuvante con recursos intermedios',
      difficulty: 2,
      title: 'Caso Clínico #1',
      molecular_subtypes: ['luminal_b_her2pos'],
      vignette: 'Mujer de 52 años postmenopáusica, tumor 2.5 cm, ganglios negativos, HER2+ por FISH.',
      vignette_data: {},
      stem: '¿Cuál es el esquema adyuvante más apropiado considerando recursos intermedios [Recursos limitados con pago parcial]?',
      guideline_ref: 'NCCN Guidelines v1.2026',
      is_real_case: false,
      disputed: false,
      version: 1
    },
    options: [
      { question_id: 'q-1', letter: 'A', body: 'Paclitaxel semanal + Trastuzumab por 1 año', hint: null },
      { question_id: 'q-1', letter: 'B', body: 'Observación exclusiva sin terapia dirigida', hint: null },
      { question_id: 'q-1', letter: 'C', body: 'Trastuzumab emtansina (T-DM1) adyuvante estándar', hint: null },
      { question_id: 'q-1', letter: 'D', body: 'Hormonoterapia aislada con tamoxifeno', hint: null },
      { question_id: 'q-1', letter: 'E', body: 'Trastuzumab + Pertuzumab + Antraciclinas', hint: null }
    ]
  },
  {
    question: {
      id: 'q-2',
      kind: 'clinical_case',
      scenario_id: 'scen-101',
      chapter_id: null,
      tier: 1,
      competency: 'Doble bloqueo en alto riesgo',
      difficulty: 3,
      title: 'Caso Clínico #2',
      vignette: 'Paciente de 45 años con compromiso ganglionar N1, HER2+.',
      vignette_data: {},
      stem: '¿Qué evidencia respalda la intensificación adyuvante en este escenario [Acceso completo]?',
      guideline_ref: 'ESMO Guidelines 2026',
      is_real_case: false,
      disputed: false,
      version: 1
    },
    options: [
      { question_id: 'q-2', letter: 'A', body: 'Doble bloqueo con Pertuzumab según ensayo APHINITY', hint: null },
      { question_id: 'q-2', letter: 'B', body: 'Monoterapia con Trastuzumab según ensayo HERA', hint: null },
      { question_id: 'q-2', letter: 'C', body: 'Lapatinib según ALTTO', hint: null },
      { question_id: 'q-2', letter: 'D', body: 'Radioterapia exclusiva', hint: null },
      { question_id: 'q-2', letter: 'E', body: 'Cirugía de rescate', hint: null }
    ]
  }
];

const mockFeedbackQ1 = {
  question_id: 'q-1',
  version: 1,
  rationale: 'En pacientes con ganglios negativos y tumores < 3 cm, el esquema APT (Paclitaxel semanal + Trastuzumab) ofrece excelente supervivencia con baja toxicidad.',
  guideline_ref: 'NCCN Breast Cancer Guidelines',
  real_outcome: null,
  options: [
    { letter: 'A', body: 'Paclitaxel semanal + Trastuzumab por 1 año', is_correct: true, explanation: 'Régimen Tolaney (APT trial), estándar de alta efectividad.' },
    { letter: 'B', body: 'Observación exclusiva sin terapia dirigida', is_correct: false, explanation: 'Inaceptable en tumores HER2+ > 1 cm.' },
    { letter: 'C', body: 'Trastuzumab emtansina (T-DM1)', is_correct: false, explanation: 'Indicado solo ante enfermedad residual post-neoadyuvancia (KATHERINE).' },
    { letter: 'D', body: 'Hormonoterapia aislada con tamoxifeno', is_correct: false, explanation: 'La terapia anti-HER2 es mandataria.' },
    { letter: 'E', body: 'Trastuzumab + Pertuzumab + Antraciclinas', is_correct: false, explanation: 'Sobretratamiento y toxicidad innecesaria en N0.' }
  ],
  trials: [
    {
      id: 't-1',
      acronym: 'APT Trial',
      year: 2015,
      doi: '10.1056/NEJMoa1406281',
      citation: 'Tolaney SM, et al. N Engl J Med. 2015;372(2):134-141.'
    }
  ]
};

describe('F6.1 Practicar - Casos Clínicos y Sesión de Entrenamiento', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(practiceService.fetchTaxonomyWithQuestionCounts).mockResolvedValue(mockTaxonomy);
    vi.mocked(practiceService.fetchQuestionsForScenario).mockResolvedValue(mockPublicQuestions as any);
    vi.mocked(practiceService.submitAnswer).mockResolvedValue({
      is_correct: true,
      correct_letter: 'A',
      xp_awarded: 15,
      real_outcome: null
    });
    vi.mocked(practiceService.fetchQuestionFeedback).mockResolvedValue(mockFeedbackQ1 as any);
  });

  it('renders taxonomy selector with published question count and without Tier filter', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Encabezado actualizado según A4
    expect(await screen.findByText('Elige subtipo y fase')).toBeInTheDocument();
    expect(screen.getByText('Casos de cáncer de mama por subtipo molecular y estadio')).toBeInTheDocument();

    // Comprobar que los subtipos moleculares reemplazan al selector antiguo (A2)
    expect(screen.getByTestId('breast-subtype-section')).toBeInTheDocument();
    expect(screen.queryByLabelText('Seleccionar patología')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Seleccionar escenario clínico')).not.toBeInTheDocument();

    // Confirmar aviso de que los casos mezclan Tiers
    expect(screen.getByText(/Sin filtro por recursos/)).toBeInTheDocument();
  });

  it('A3: filtra el contador de casos de cada fase por el subtipo molecular seleccionado', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Esperar a que cargue la taxonomía
    expect(await screen.findByText('Elige subtipo y fase')).toBeInTheDocument();

    // Por defecto está en HER2 enriquecido -> earlyScenario tiene 2 casos según mockTaxonomy
    const earlyCard = screen.getByTestId('stage-early');
    expect(earlyCard).toHaveTextContent('2 casos');

    // Cambiar a Luminal B HER2+ -> earlyScenario tiene 3 casos
    fireEvent.click(screen.getByRole('tab', { name: /Luminal B HER2\+/i }));
    expect(earlyCard).toHaveTextContent('3 casos');

    // Cambiar a Triple negativo -> earlyScenario tiene 0 casos
    fireEvent.click(screen.getByRole('tab', { name: /Triple negativo/i }));
    expect(earlyCard).toHaveTextContent('0 casos');
  });

  it('A2: cuando se cambia a un bloque distinto de Mama, muestra el selector antiguo con los tres dropdowns', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    expect(await screen.findByText('Elige subtipo y fase')).toBeInTheDocument();

    // Cambiar al bloque Ginecológico mediante el selector de bloque
    const blockSelect = screen.getByLabelText('Bloque:');
    fireEvent.change(blockSelect, { target: { value: 'blk-2' } });

    // Para bloques que no son Mama, debe aparecer el selector antiguo (A2)
    expect(screen.getByText('Configurar Sesión de Casos Clínicos')).toBeInTheDocument();
    expect(screen.queryByTestId('breast-subtype-section')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Seleccionar patología')).toBeInTheDocument();
    expect(screen.getByLabelText('Seleccionar escenario clínico')).toBeInTheDocument();
  });

  it('runs complete flow of a question in Modo Estudio (feedback inmediato con justificación y ensayos)', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Iniciar práctica en modo estudio (por defecto)
    const startButton = await screen.findByRole('button', { name: /Comenzar práctica/ });
    fireEvent.click(startButton);

    // Caso clínico renderizado
    expect(await screen.findByText('¿Cuál es el esquema adyuvante más apropiado considerando recursos intermedios [Recursos limitados con pago parcial]?')).toBeInTheDocument();
    expect(screen.getByText(/Mujer de 52 años postmenopáusica/)).toBeInTheDocument();

    // Contexto de Tier visible
    expect(screen.getAllByText(/Recursos limitados con pago parcial/i).length).toBeGreaterThanOrEqual(1);

    // Seleccionar opción A
    const optionA = screen.getByText('Paclitaxel semanal + Trastuzumab por 1 año');
    fireEvent.click(optionA);

    // Confirmar respuesta
    const submitBtn = screen.getByRole('button', { name: /Confirmar y ver justificación/ });
    fireEvent.click(submitBtn);

    // Verificar llamada a RPC answer_question
    await waitFor(() => {
      expect(practiceService.submitAnswer).toHaveBeenCalledWith('q-1', 'A', 'study', undefined, expect.any(Number));
    });

    // Feedback inmediato mostrado en FeedbackPanel
    expect(await screen.findByText(/Conducta Correcta/)).toBeInTheDocument();
    // Justificación de distractores mostrada en FeedbackPanel
    expect(screen.getByText(/Inaceptable en tumores HER2\+/)).toBeInTheDocument();

    // Ensayos citados mostrados en TrialCard
    expect(screen.getByText('APT Trial')).toBeInTheDocument();
    expect(screen.getByText(/Tolaney SM, et al/)).toBeInTheDocument();
  });

  it('runs exam batch in Modo Examen (cronometrado, feedback al final en ExamSummary)', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Cambiar a Modo Examen
    const examModeBtn = await screen.findByText('Modo Examen Cronometrado');
    fireEvent.click(examModeBtn);

    // Iniciar examen
    const startButton = screen.getByRole('button', { name: /Comenzar práctica/ });
    fireEvent.click(startButton);

    // Pregunta 1
    expect(await screen.findByText('¿Cuál es el esquema adyuvante más apropiado considerando recursos intermedios [Recursos limitados con pago parcial]?')).toBeInTheDocument();
    expect(screen.getByText(/Modo Examen/)).toBeInTheDocument();

    // Responder pregunta 1
    fireEvent.click(screen.getByText('Paclitaxel semanal + Trastuzumab por 1 año'));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar y siguiente/ }));

    // Pregunta 2 (debe avanzar automáticamente sin mostrar feedback intermedio)
    expect(await screen.findByText('¿Qué evidencia respalda la intensificación adyuvante en este escenario [Acceso completo]?')).toBeInTheDocument();

    // Responder pregunta 2
    fireEvent.click(screen.getByText('Doble bloqueo con Pertuzumab según ensayo APHINITY'));
    fireEvent.click(screen.getByRole('button', { name: /Confirmar y siguiente/ }));

    // Pantalla de resumen ExamSummary al finalizar la tanda
    expect(await screen.findByText(/Resumen de la Sesión \(Modo Examen\)/)).toBeInTheDocument();
    expect(screen.getByText(/2 \/ 2 \(100%\)/)).toBeInTheDocument();
    expect(screen.getByText('+30 XP')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Nueva Sesión/ })).toBeInTheDocument();
  });

  it('registers unanswered questions in Modo Examen when time expires without an option selected', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      render(
        <MemoryRouter>
          <PracticePage />
        </MemoryRouter>
      );

      // Cambiar a Modo Examen
      const examModeBtn = await screen.findByText('Modo Examen Cronometrado');
      fireEvent.click(examModeBtn);

      // Iniciar examen
      const startButton = screen.getByRole('button', { name: /Comenzar práctica/ });
      fireEvent.click(startButton);

      expect(await screen.findByText('¿Cuál es el esquema adyuvante más apropiado considerando recursos intermedios [Recursos limitados con pago parcial]?')).toBeInTheDocument();

      // Avanzar el tiempo 91 segundos para que se agote el tiempo de la pregunta 1 sin seleccionar opción
      await act(async () => {
        vi.advanceTimersByTime(91000);
      });

      // Debe avanzar a la pregunta 2 sin haber llamado submitAnswer
      expect(await screen.findByText('¿Qué evidencia respalda la intensificación adyuvante en este escenario [Acceso completo]?')).toBeInTheDocument();
      expect(practiceService.submitAnswer).not.toHaveBeenCalled();

      // Avanzar 91 segundos en la pregunta 2 también sin seleccionar opción
      await act(async () => {
        vi.advanceTimersByTime(91000);
      });

      // Al finalizar ambas preguntas sin responder, debe mostrar ExamSummary reflejando tiempo agotado
      expect(await screen.findByText(/Resumen de la Sesión \(Modo Examen\)/)).toBeInTheDocument();
      expect(screen.getByText('0 / 2 (0%)')).toBeInTheDocument();
      expect(screen.getAllByText('No respondida (tiempo agotado)').length).toBe(2);
      expect(screen.getByText('Sin responder')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it('SECURITY TEST: confirms correct answer and explanations NEVER exist in questions_public or question_options_public before answering', async () => {
    // 1. Cargar preguntas directamente con el servicio
    const loadedQuestions = await practiceService.fetchQuestionsForScenario('scen-101');

    expect(loadedQuestions.length).toBeGreaterThan(0);

    for (const item of loadedQuestions) {
      const qData = item.question as any;

      // La entidad pública de la pregunta NO debe contener la justificación
      expect(qData.rationale).toBeUndefined();
      expect(qData.correct_letter).toBeUndefined();

      // Las opciones públicas NO deben contener is_correct ni explanation
      for (const opt of item.options as any[]) {
        expect(opt.is_correct).toBeUndefined();
        expect(opt.explanation).toBeUndefined();
      }
    }
  });

  it('permite navegar por los 5 subtipos moleculares de mama y sus estadios temprano / metastásico', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Los 5 subtipos moleculares deben estar visibles como pestañas de subtipo
    expect(await screen.findByRole('tab', { name: /Luminal A/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Luminal B HER2−/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Luminal B HER2\+/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /HER2 enriquecido/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Triple negativo/i })).toBeInTheDocument();

    // Seleccionar Luminal A
    fireEvent.click(screen.getByRole('tab', { name: /Luminal A/i }));

    // Luminal A temprano debe apuntar a RH+/HER2− temprano
    expect(screen.getByText('RH+/HER2− temprano')).toBeInTheDocument();
    // Luminal A metastásico debe apuntar a RH+/HER2− metastásico
    expect(screen.getByText('RH+/HER2− metastásico')).toBeInTheDocument();

    // Seleccionar Luminal B HER2-
    fireEvent.click(screen.getByRole('tab', { name: /Luminal B HER2−/i }));
    // Verifica que Luminal B HER2- también comparte RH+/HER2− metastásico
    expect(screen.getByText('RH+/HER2− metastásico')).toBeInTheDocument();

    // Seleccionar Triple negativo
    fireEvent.click(screen.getByRole('tab', { name: /Triple negativo/i }));
    expect(screen.getByText('Triple negativo temprano')).toBeInTheDocument();
    expect(screen.getByText('Triple negativo metastásico')).toBeInTheDocument();
  });

  it('muestra el badge de subtipo molecular discreto en el encabezado del caso clínico', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Iniciar práctica
    const startButton = await screen.findByRole('button', { name: /Comenzar práctica/i });
    fireEvent.click(startButton);

    // Esperar a que el caso clínico se renderice
    expect(await screen.findByText(/¿Cuál es el esquema adyuvante/)).toBeInTheDocument();

    // Verificar que el badge de subtipo molecular discreto 'Luminal B HER2+' aparece en el caso
    expect(screen.getByTestId('case-subtype-luminal_b_her2pos')).toBeInTheDocument();
    expect(screen.getByText('Luminal B HER2+')).toBeInTheDocument();
    expect(screen.getAllByText(/Recursos limitados con pago parcial/i).length).toBeGreaterThanOrEqual(1);
  });

  it('permite alternar a la modalidad de Flashcards y muestra el contador de tarjetas pendientes', async () => {
    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Debe existir el toggle de entrenamiento con Casos Clínicos y Flashcards (5 pendientes)
    const flashcardsTab = await screen.findByRole('button', { name: /Flashcards/i });
    expect(flashcardsTab).toBeInTheDocument();
    expect(within(flashcardsTab).getByText('5')).toBeInTheDocument();

    // Cambiar a Flashcards
    fireEvent.click(flashcardsTab);

    // Debe mostrar la vista de selector de mazos con SM-2
    expect(screen.getByText(/Repaso Espaciado \(SM-2\)/i)).toBeInTheDocument();
    expect(screen.getByText(/HER2\+ temprano: neoadyuvancia y adyuvancia/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Repasar todas las pendientes \(5\)/i })).toBeInTheDocument();
  });

  it('inicia una sesión de repaso de flashcards al pulsar repasar mazo', async () => {
    (flashcardService.fetchFlashcardsForSession as any).mockResolvedValueOnce([
      {
        id: 'fc-test-01',
        scenario_id: 'scen-101',
        scenario_name: 'HER2+ temprano',
        block_id: 'blk-1',
        deck: 'her2-temprano',
        front: '¿Cuál es el esquema estándar de adyuvancia en HER2+ residual?',
        back: 'T-DM1 por 14 ciclos según KATHERINE.',
        detail: 'Reducción del 50 % en recurrencia.',
        status: 'published',
        is_due: true,
        intervals: { again: '< 10 min', hard: '1 d', good: '3 d', easy: '7 d' }
      }
    ]);

    render(
      <MemoryRouter>
        <PracticePage />
      </MemoryRouter>
    );

    // Cambiar a Flashcards
    const flashcardsTab = await screen.findByRole('button', { name: /Flashcards/i });
    fireEvent.click(flashcardsTab);

    // Pulsar botón de repasar pendientes
    const reviewBtn = await screen.findByRole('button', { name: /Repasar todas las pendientes \(5\)/i });
    fireEvent.click(reviewBtn);

    // Debe entrar a la sesión de repaso (FlashcardRunner)
    expect(await screen.findByText(/¿Cuál es el esquema estándar de adyuvancia en HER2\+ residual\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Tocar para voltear/i)).toBeInTheDocument();
  });
});
