import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppShell, ScreenHeader, Toast, EmptyState } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { useOptionalAuth } from '../auth/AuthContext';
import { t } from '../../i18n';
import {
  practiceService,
  type BlockTaxonomy,
  type QuestionWithPublicOptions
} from './services/practiceService';
import {
  flashcardService,
  type ScenarioDeck,
  type FlashcardItem
} from './services/flashcardService';
import type { MolecularSubtypeKey } from './constants/molecularSubtypes';
import PracticeSelector from './components/PracticeSelector';
import QuestionRunner, { type ExamSessionResult } from './components/QuestionRunner';
import ExamSummary from './components/ExamSummary';
import FlashcardDeckSelector from './components/FlashcardDeckSelector';
import FlashcardRunner, { type FlashcardSessionResult } from './components/FlashcardRunner';
import FlashcardSessionSummary from './components/FlashcardSessionSummary';
import styles from './PracticePage.module.css';

export default function PracticePage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();
  const auth = useOptionalAuth();
  const user = auth?.user ?? null;
  const [searchParams] = useSearchParams();
  const initialModeParam = searchParams.get('mode') === 'flashcards' ? 'flashcards' : 'cases';

  // Tipo de entrenamiento: Casos Clínicos o Flashcards
  const [trainingType, setTrainingType] = useState<'cases' | 'flashcards'>(initialModeParam);

  // --- Estado de Casos Clínicos ---
  const [casesViewState, setCasesViewState] = useState<'select' | 'running' | 'summary'>('select');
  const [taxonomy, setTaxonomy] = useState<BlockTaxonomy[]>([]);
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [selectedSubtype, setSelectedSubtype] = useState<MolecularSubtypeKey>('her2_enriquecido');
  const [selectedMode, setSelectedMode] = useState<'study' | 'exam'>('study');
  const [questions, setQuestions] = useState<QuestionWithPublicOptions[]>([]);
  const [sessionResults, setSessionResults] = useState<ExamSessionResult[]>([]);

  // --- Estado de Flashcards (F6.2) ---
  const [fcViewState, setFcViewState] = useState<'select' | 'running' | 'summary'>('select');
  const [decks, setDecks] = useState<ScenarioDeck[]>([]);
  const [totalDueFlashcards, setTotalDueFlashcards] = useState(0);
  const [totalFlashcards, setTotalFlashcards] = useState(0);
  const [activeDeckTitle, setActiveDeckTitle] = useState('Todas las flashcards');
  const [activeCards, setActiveCards] = useState<FlashcardItem[]>([]);
  const [fcSessionResult, setFcSessionResult] = useState<FlashcardSessionResult | null>(null);

  // --- Estado compartido ---
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Carga de taxonomía para casos
  const loadTaxonomy = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await practiceService.fetchTaxonomyWithQuestionCounts();
      setTaxonomy(data);

      const firstAvailable = data
        .flatMap((b) => b.pathologies)
        .flatMap((p) => p.scenarios)
        .find((s) => s.publishedQuestionsCount > 0);

      if (firstAvailable) {
        setSelectedScenarioId(firstAvailable.id);
      }
    } catch (err: unknown) {
      setToastMessage(`Error al cargar taxonomía: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Carga de mazos y estadísticas para flashcards (F6.2)
  const loadFlashcardsData = useCallback(async () => {
    try {
      const overview = await flashcardService.fetchFlashcardDecksWithStats(user?.id);
      setDecks(overview.decks);
      setTotalDueFlashcards(overview.totalDueCount);
      setTotalFlashcards(overview.totalCardsCount);
    } catch (err: unknown) {
      // No bloquear la app si hay error consultando flashcards
      console.warn('Error consultando mazos de flashcards:', err);
    }
  }, [user?.id]);

  useEffect(() => {
    loadTaxonomy();
    loadFlashcardsData();
  }, [loadTaxonomy, loadFlashcardsData]);

  // Manejo de Casos Clínicos
  const handleStartPractice = async () => {
    if (!selectedScenarioId) return;

    try {
      setIsLoading(true);
      const loadedQuestions = await practiceService.fetchQuestionsForScenario(
        selectedScenarioId,
        25,
        selectedSubtype || undefined
      );
      if (loadedQuestions.length === 0) {
        setToastMessage('Este escenario no cuenta con casos clínicos publicados actualmente.');
        return;
      }

      setQuestions(loadedQuestions);
      setCasesViewState('running');
    } catch (err: unknown) {
      setToastMessage(`Error al iniciar casos: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishCasesSession = (results: ExamSessionResult[]) => {
    setSessionResults(results);
    setCasesViewState('summary');
  };

  const handleRestartCases = () => {
    setQuestions([]);
    setSessionResults([]);
    setCasesViewState('select');
  };

  // Manejo de Flashcards (F6.2)
  const handleStartFlashcardSession = async (scenarioId: string | 'all', onlyDue: boolean) => {
    try {
      setIsLoading(true);
      const targetDeck = decks.find((d) => d.scenarioId === scenarioId);
      const title =
        scenarioId === 'all'
          ? onlyDue
            ? 'Todas las pendientes de hoy'
            : 'Todas las flashcards'
          : targetDeck?.scenarioName || 'Mazo de Flashcards';

      setActiveDeckTitle(title);

      const cards = await flashcardService.fetchFlashcardsForSession(
        scenarioId === 'all' ? null : scenarioId,
        onlyDue,
        user?.id
      );

      if (cards.length === 0) {
        setToastMessage('No hay tarjetas disponibles en este mazo para el criterio seleccionado.');
        return;
      }

      setActiveCards(cards);
      setFcViewState('running');
    } catch (err: unknown) {
      setToastMessage(`Error al iniciar sesión de repaso: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishFlashcardSession = (result: FlashcardSessionResult) => {
    setFcSessionResult(result);
    setFcViewState('summary');
    loadFlashcardsData();
  };

  const handleRestartFlashcards = () => {
    setActiveCards([]);
    setFcSessionResult(null);
    setFcViewState('select');
    loadFlashcardsData();
  };

  const isRunnerActive =
    (trainingType === 'cases' && casesViewState === 'running') ||
    (trainingType === 'flashcards' && fcViewState === 'running');

  const activeScenarioIdForContext =
    questions[0]?.question?.scenario_id || selectedScenarioId;
  const activeScenarioContext = taxonomy
    .flatMap((b) =>
      b.pathologies.flatMap((p) =>
        p.scenarios.map((s) => ({
          id: s.id,
          blockName: b.name,
          pathologyName: p.name,
          scenarioName: s.name
        }))
      )
    )
    .find((s) => s.id === activeScenarioIdForContext);

  return (
    <AppShell activeTab="practicar" onTabChange={handleTabChange}>
      {!isRunnerActive && (
        <ScreenHeader
          title={t('tabs.practicar')}
          kicker={trainingType === 'cases' ? 'Casos Clínicos de Decisión Terapéutica' : 'Repaso Espaciado SM-2'}
        />
      )}

      {toastMessage && (
        <div style={{ margin: 'var(--space-3) 0' }}>
          <Toast tone="alert" onAction={() => setToastMessage(null)}>
            {toastMessage}
          </Toast>
        </div>
      )}

      {/* Selector de modo de práctica (oculto durante sesión activa) */}
      {!isRunnerActive && (
        <nav className={styles.typeSwitcher} aria-label="Modalidad de práctica">
          <button
            type="button"
            className={`${styles.typeBtn} ${trainingType === 'cases' ? styles.typeBtnActive : ''}`}
            onClick={() => {
              setTrainingType('cases');
              handleRestartCases();
            }}
          >
            Casos Clínicos
          </button>
          <button
            type="button"
            className={`${styles.typeBtn} ${trainingType === 'flashcards' ? styles.typeBtnActive : ''}`}
            onClick={() => {
              setTrainingType('flashcards');
              handleRestartFlashcards();
            }}
          >
            Flashcards
            {totalDueFlashcards > 0 && (
              <span className={styles.duePill}>
                {totalDueFlashcards}
              </span>
            )}
          </button>
        </nav>
      )}

      <div className={styles.container}>
        {trainingType === 'cases' ? (
          /* --- SECCIÓN CASOS CLÍNICOS --- */
          isLoading && casesViewState === 'select' && taxonomy.length === 0 ? (
            <div className={styles.loadingBox}>
              Cargando catálogo de casos clínicos publicados...
            </div>
          ) : casesViewState === 'select' ? (
            taxonomy.length === 0 ? (
              <EmptyState
                icon="clipboard"
                title={t('emptyStates.practicarTitle')}
                body={t('emptyStates.practicarBody')}
              />
            ) : (
              <PracticeSelector
                taxonomy={taxonomy}
                selectedScenarioId={selectedScenarioId}
                onSelectScenario={setSelectedScenarioId}
                selectedSubtype={selectedSubtype}
                onSelectSubtype={setSelectedSubtype}
                selectedMode={selectedMode}
                onChangeMode={setSelectedMode}
                onStartPractice={handleStartPractice}
                isLoading={isLoading}
              />
            )
          ) : casesViewState === 'running' ? (
            <QuestionRunner
              questions={questions}
              mode={selectedMode}
              blockName={activeScenarioContext?.blockName}
              scenarioName={activeScenarioContext?.scenarioName}
              onFinishSession={handleFinishCasesSession}
              onExit={handleRestartCases}
            />
          ) : (
            <ExamSummary
              results={sessionResults}
              mode={selectedMode}
              onRestart={handleRestartCases}
            />
          )
        ) : (
          /* --- SECCIÓN FLASHCARDS (F6.2) --- */
          fcViewState === 'select' ? (
            <FlashcardDeckSelector
              decks={decks}
              totalDue={totalDueFlashcards}
              totalCards={totalFlashcards}
              onSelectDeck={handleStartFlashcardSession}
              isLoading={isLoading}
            />
          ) : fcViewState === 'running' ? (
            <FlashcardRunner
              cards={activeCards}
              deckTitle={activeDeckTitle}
              onFinish={handleFinishFlashcardSession}
              onExit={handleRestartFlashcards}
            />
          ) : fcSessionResult ? (
            <FlashcardSessionSummary
              result={fcSessionResult}
              deckTitle={activeDeckTitle}
              onReviewAnother={handleRestartFlashcards}
              onReturnToPractice={() => {
                setTrainingType('cases');
                handleRestartCases();
              }}
            />
          ) : null
        )}
      </div>
    </AppShell>
  );
}
