import React, { useState, useEffect } from 'react';
import {
  TrialCard,
  DrugChip,
  Skeleton,
  Sheet,
  Button,
  TierBadge,
  AnswerOption,
  FeedbackPanel,
  Toast
} from '../../../../design-system';
import { useSound } from '../../../../lib/sound/SoundContext';
import { AlgorithmRenderer } from '../AlgorithmRenderer/AlgorithmRenderer';
import { learnService, type ScenarioRouteData, type ChapterDrug } from '../../services/learnService';
import {
  practiceService,
  type AnswerResult,
  type QuestionFeedback
} from '../../../practice/services/practiceService';
import styles from './ChapterReader.module.css';

// UUIDs canónicos del algoritmo clínico HER2+ temprano
const REAL_NODE_IDS = {
  NODE_1_DIAG: 'a1000001-0000-4000-8000-000000000001',
  NODE_2_STAGE: 'a1000001-0000-4000-8000-000000000002',
  NODE_3_SURGERY: 'a1000001-0000-4000-8000-000000000003',
  NODE_4_APT: 'a1000001-0000-4000-8000-000000000004',
  NODE_5_NEOADJ: 'a1000001-0000-4000-8000-000000000005',
  NODE_6_PCR: 'a1000001-0000-4000-8000-000000000006',
  NODE_7_COMPLETE: 'a1000001-0000-4000-8000-000000000007',
  NODE_8_KATHERINE: 'a1000001-0000-4000-8000-000000000008',
  NODE_9_RESIDUAL_DECISION: 'a1000001-0000-4000-8000-000000000009',
  NODE_10_TDXD: 'a1000001-0000-4000-8000-000000000010',
  NODE_11_SURG_PT1A: 'a1000001-0000-4000-8000-000000000011',
  NODE_12_SURG_HIGH_RISK: 'a1000001-0000-4000-8000-000000000012',
  NODE_13_ENDOCRINE_NERATINIB: 'a1000001-0000-4000-8000-000000000013'
};

// Mapeo pedagógico de nodos encendidos según el capítulo para HER2+ temprano (con UUIDs reales y alias fixture)
const CHAPTER_PARTIAL_NODES_MAP: Record<number, { partialIds: string[]; highlightId: string }> = {
  1: {
    partialIds: [REAL_NODE_IDS.NODE_1_DIAG, 'node-1-diag'],
    highlightId: REAL_NODE_IDS.NODE_1_DIAG
  },
  2: {
    // Ajuste 3: HERA y NSABP B-31 fueron de adyuvancia tras cirugía en mayor riesgo (...012)
    partialIds: [
      REAL_NODE_IDS.NODE_1_DIAG,
      REAL_NODE_IDS.NODE_2_STAGE,
      REAL_NODE_IDS.NODE_3_SURGERY,
      REAL_NODE_IDS.NODE_12_SURG_HIGH_RISK,
      'node-1-diag',
      'node-2-stage-dec',
      'node-3-surgery',
      'node-7-complete-trast'
    ],
    highlightId: REAL_NODE_IDS.NODE_12_SURG_HIGH_RISK
  },
  3: {
    partialIds: [
      REAL_NODE_IDS.NODE_1_DIAG,
      REAL_NODE_IDS.NODE_2_STAGE,
      REAL_NODE_IDS.NODE_3_SURGERY,
      REAL_NODE_IDS.NODE_4_APT,
      'node-1-diag',
      'node-2-stage-dec',
      'node-3-surgery',
      'node-4-apt'
    ],
    highlightId: REAL_NODE_IDS.NODE_4_APT
  },
  4: {
    // Ajuste 4: APHINITY fue adyuvante tras cirugía en riesgo mayor; incluye ...012
    partialIds: [
      REAL_NODE_IDS.NODE_1_DIAG,
      REAL_NODE_IDS.NODE_2_STAGE,
      REAL_NODE_IDS.NODE_12_SURG_HIGH_RISK,
      REAL_NODE_IDS.NODE_5_NEOADJ,
      REAL_NODE_IDS.NODE_6_PCR,
      REAL_NODE_IDS.NODE_7_COMPLETE,
      'node-1-diag',
      'node-2-stage-dec',
      'node-5-neoadj',
      'node-6-pcr-dec',
      'node-7-complete-trast'
    ],
    highlightId: REAL_NODE_IDS.NODE_5_NEOADJ
  },
  5: {
    partialIds: [
      REAL_NODE_IDS.NODE_6_PCR,
      REAL_NODE_IDS.NODE_9_RESIDUAL_DECISION,
      REAL_NODE_IDS.NODE_8_KATHERINE,
      REAL_NODE_IDS.NODE_10_TDXD,
      'node-6-pcr-dec',
      'node-8-katherine',
      'node-1-diag',
      'node-2-stage-dec',
      'node-3-surgery',
      'node-4-apt',
      'node-5-neoadj',
      'node-7-complete-trast'
    ],
    highlightId: REAL_NODE_IDS.NODE_10_TDXD
  }
};

export interface ChapterReaderProps {
  scenarioSlugOrId?: string;
  initialChapterPosition?: number;
  onBackToCatalog?: () => void;
  onOpenFullAlgorithm?: () => void;
  onPracticeCases?: () => void;
  onPracticeFlashcards?: () => void;
}

export function ChapterReader({
  scenarioSlugOrId = 'her2-temprano',
  initialChapterPosition = 1,
  onBackToCatalog,
  onOpenFullAlgorithm,
  onPracticeCases,
  onPracticeFlashcards
}: ChapterReaderProps): React.ReactElement {
  const [loading, setLoading] = useState(true);
  const [routeData, setRouteData] = useState<ScenarioRouteData | null>(null);
  const [currentPosition, setCurrentPosition] = useState(initialChapterPosition);
  const [completing, setCompleting] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);
  const [selectedDrug, setSelectedDrug] = useState<ChapterDrug | null>(null);
  const [draftLetters, setDraftLetters] = useState<Record<string, string>>({});
  const [submittingQId, setSubmittingQId] = useState<string | null>(null);
  const [answeredChecks, setAnsweredChecks] = useState<
    Record<string, { selectedLetter: string; result: AnswerResult; feedback?: QuestionFeedback | null }>
  >({});
  const [chapterToast, setChapterToast] = useState<string | null>(null);
  const { playSuccess, playError, playXp, playTap, playSessionComplete } = useSound();

  useEffect(() => {
    let mounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const data = await learnService.getScenarioRoute(scenarioSlugOrId);
        if (mounted && data) {
          setRouteData(data);
          // Si el initialChapterPosition excede los capítulos disponibles, ajustar al primero
          if (initialChapterPosition > data.chapters.length && data.chapters.length > 0) {
            setCurrentPosition(1);
          }
        }
      } catch (err) {
        console.error('Error loading scenario route:', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadData();
    return () => {
      mounted = false;
    };
  }, [scenarioSlugOrId, initialChapterPosition]);

  if (loading) {
    return (
      <div className={styles.chapterContainer} data-testid="chapter-reader-loading">
        <Skeleton height={36} width={180} />
        <Skeleton height={90} width="100%" />
        <Skeleton height={240} width="100%" />
      </div>
    );
  }

  if (!routeData || routeData.chapters.length === 0) {
    return (
      <div className={styles.chapterContainer}>
        <div className={styles.topBarNavigation}>
          <button type="button" className={styles.backBtn} onClick={onBackToCatalog}>
            ← Volver a la Ruta
          </button>
        </div>
        <div className={styles.cardSection} style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
          <h3>No se encontraron capítulos publicados para esta ruta</h3>
          <p style={{ color: 'var(--ink-secondary)' }}>
            Este escenario clínico aún no tiene capítulos disponibles.
          </p>
        </div>
      </div>
    );
  }

  const chapters = routeData.chapters;
  const currentChapter = chapters.find(c => c.position === currentPosition) || chapters[0];
  const currentIndex = chapters.findIndex(c => c.id === currentChapter.id);
  const completedCount = chapters.filter(c => c.is_completed).length;
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < chapters.length - 1;
  const nextChapter = hasNext ? chapters[currentIndex + 1] : null;

  const handleStepClick = (position: number) => {
    playTap();
    setCurrentPosition(position);
    setJustCompleted(false);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Fallback para entornos de prueba como jsdom
      }
    }
  };

  const handleCompleteChapter = async () => {
    if (currentChapter.is_completed || completing) return;
    setCompleting(true);
    playTap();
    try {
      const ok = await learnService.completeChapter(currentChapter.id);
      if (ok) {
        const updatedChapters = chapters.map(ch =>
          ch.id === currentChapter.id ? { ...ch, is_completed: true } : ch
        );
        const allFinished = updatedChapters.every(ch => ch.is_completed);

        setRouteData(prev =>
          prev
            ? {
                ...prev,
                chapters: updatedChapters
              }
            : prev
        );
        setJustCompleted(true);
        if (allFinished) {
          playSessionComplete();
        } else {
          playXp();
        }
        setChapterToast('Capítulo completado (+30 XP)');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCompleting(false);
    }
  };

  const handleAdvanceNextSection = async () => {
    if (!nextChapter) return;
    // Si ya respondió las preguntas de control y pasa al siguiente nivel, iluminar el capítulo completado
    if (!currentChapter.is_completed && allChecksAnswered && !completing) {
      try {
        const ok = await learnService.completeChapter(currentChapter.id);
        if (ok) {
          setRouteData(prev =>
            prev
              ? {
                  ...prev,
                  chapters: prev.chapters.map(ch =>
                    ch.id === currentChapter.id ? { ...ch, is_completed: true } : ch
                  )
                }
              : prev
          );
          playXp();
          setChapterToast(
            `¡Capítulo ${currentChapter.position} superado (+30 XP)! Pasaste al Nivel ${nextChapter.position}.`
          );
        } else {
          playTap();
        }
      } catch {
        playTap();
      }
    } else {
      playTap();
    }

    setCurrentPosition(nextChapter.position);
    setJustCompleted(false);
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch {
        // Fallback para entornos de prueba como jsdom
      }
    }
  };

  const handleAnswerCheckQuestion = async (questionId: string) => {
    const selectedLetter = draftLetters[questionId];
    if (!selectedLetter || submittingQId) return;
    playTap();
    setSubmittingQId(questionId);
    try {
      const res = await practiceService.submitAnswer(questionId, selectedLetter, 'chapter');
      if (res.is_correct) {
        playSuccess();
      } else {
        playError();
      }
      let fb: QuestionFeedback | null = null;
      try {
        fb = await practiceService.fetchQuestionFeedback(questionId);
      } catch {
        fb = null;
      }
      setAnsweredChecks(prev => ({
        ...prev,
        [questionId]: { selectedLetter, result: res, feedback: fb }
      }));
    } catch (e) {
      console.error('Error answering chapter check:', e);
    } finally {
      setSubmittingQId(null);
    }
  };

  const checkQuestions = currentChapter.check_questions || [];
  const answeredCheckCount = checkQuestions.filter(cq => cq.question.id && answeredChecks[cq.question.id]).length;
  const allChecksAnswered = checkQuestions.length === 0 || answeredCheckCount === checkQuestions.length;

  // Nodos parciales dinámicos acumulados hasta el capítulo actual (position <= currentChapter.position)
  const previousNodeIds = new Set<string>();
  const cumulativeNodeIds = new Set<string>();
  for (const ch of chapters) {
    if (ch.position < currentChapter.position) {
      (ch.node_ids || []).forEach(id => {
        previousNodeIds.add(id);
        cumulativeNodeIds.add(id);
      });
    } else if (ch.position === currentChapter.position) {
      (ch.node_ids || []).forEach(id => cumulativeNodeIds.add(id));
    }
  }

  const isLegacyHer2 = routeData.scenario.slug === 'her2-temprano';
  const defaultMapping = isLegacyHer2
    ? CHAPTER_PARTIAL_NODES_MAP[currentChapter.position]
    : undefined;

  const currentChapterNodeIds = currentChapter.node_ids || [];
  const newlyIntroducedNodeId =
    currentChapterNodeIds.find(id => !previousNodeIds.has(id)) || currentChapterNodeIds[0];

  const partialIds =
    cumulativeNodeIds.size > 0
      ? Array.from(cumulativeNodeIds)
      : defaultMapping?.partialIds || [];

  const highlightId =
    newlyIntroducedNodeId || defaultMapping?.highlightId || partialIds[0];

  const partialConfig = {
    partialIds,
    highlightId
  };

  return (
    <div className={styles.chapterContainer} data-testid="chapter-reader">
      {/* Barra superior de navegación */}
      <div className={styles.topBarNavigation}>
        <button
          type="button"
          className={styles.backBtn}
          onClick={onBackToCatalog}
          data-testid="back-to-catalog-btn"
        >
          ← Catálogo de Rutas
        </button>
        {onOpenFullAlgorithm && (
          <button
            type="button"
            className={styles.backBtn}
            onClick={onOpenFullAlgorithm}
            data-testid="open-full-algorithm-btn"
          >
            Ver Algoritmo Completo ↗
          </button>
        )}
      </div>

      {/* 1. Título del tema y botones numerados de capítulos desde el 1 */}
      <section className={styles.stepperSection} aria-label="Progreso de la Ruta">
        <div className={styles.stepperHeader}>
          <div className={styles.stepperTitleWrap}>
            <span className={styles.stepperKicker}>
              {routeData.scenario.pathology_name || 'Mama'} · Ruta Clínica
            </span>
            <h2 className={styles.routeTopicTitle}>{routeData.scenario.name}</h2>
          </div>
          <span className={`${styles.stepperProgressText} ot-tnum`}>
            Nivel {currentChapter.position} de {chapters.length} ({completedCount}/{chapters.length})
          </span>
        </div>

        <div className={styles.progressBarTrack}>
          <div
            className={styles.progressBarFill}
            style={{ width: `${Math.round(((currentIndex + 1) / chapters.length) * 100)}%` }}
          />
        </div>

        <div className={styles.stepsRow} role="tablist" aria-label="Niveles de capítulos">
          {chapters.map(ch => {
            const isActive = ch.position === currentChapter.position;
            const isDone = ch.is_completed;
            const classes = [
              styles.stepItem,
              isDone ? styles.stepDone : '',
              isActive ? styles.stepActive : ''
            ].filter(Boolean).join(' ');

            return (
              <button
                key={ch.id}
                type="button"
                className={classes}
                onClick={() => handleStepClick(ch.position)}
                role="tab"
                aria-selected={isActive}
                title={ch.title}
                data-testid={`stepper-step-${ch.position}`}
              >
                <span className={`${styles.stepNumber} ot-tnum`}>
                  {isDone ? `✓ ${ch.position}` : ch.position}
                </span>
                <span className={styles.stepLabel}>
                  Cap. {ch.position}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Sección de Narrativa Académica y Cambio de Estándar */}
      <section className={styles.cardSection}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>
            <span>📖</span> Narrativa Clínica
          </h2>
          {currentChapter.era && (
            <span style={{ fontSize: '12px', color: 'var(--ink-secondary)', fontFamily: 'var(--font-data)' }}>
              Era: {currentChapter.era}
            </span>
          )}
        </div>

        <h1 className={styles.chapterTitle}>{currentChapter.title}</h1>

        <div className={styles.chapterMetaRow}>
          <span className={styles.chapterMetaItem}>
            ⏱️ {currentChapter.reading_minutes || 5} min de lectura
          </span>
          <span className={styles.chapterMetaItem}>
            🔬 {routeData.scenario.pathology_name || 'Mama'}
          </span>
        </div>

        <div className={styles.narrativeBody}>
          {currentChapter.narrative.split('\n\n').map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {currentChapter.paradigm_shift && (
          <div className={styles.paradigmCallout} role="note">
            <div className={styles.paradigmTitle}>Cambio de Estándar y Paradigma</div>
            <p className={styles.paradigmText}>{currentChapter.paradigm_shift}</p>
          </div>
        )}
      </section>

      {/* 3. Ensayos Clínicos Pivotales */}
      {currentChapter.trials && currentChapter.trials.length > 0 && (
        <section className={styles.cardSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>
              <span>🧪</span> Evidencia Pivotal Citada
            </h3>
          </div>
          <div className={styles.trialsGrid}>
            {currentChapter.trials.map(trial => (
              <TrialCard
                key={trial.id}
                name={trial.acronym || trial.name}
                title={trial.name}
                year={trial.year ? `${trial.year}` : undefined}
                design={trial.phase || undefined}
                endpoint={trial.primary_endpoint || undefined}
                hr={trial.hazard_ratio ? `${trial.hazard_ratio}` : undefined}
                ci={
                  trial.ci_lower && trial.ci_upper
                    ? `${trial.ci_lower}–${trial.ci_upper}`
                    : undefined
                }
                citation={`${trial.year}`}
                doi={trial.doi || undefined}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Algoritmo Parcial con el nodo introducido en este capítulo */}
      <section className={styles.cardSection}>
        <div className={styles.sectionHeader}>
          <h3 className={styles.sectionTitle}>
            <span>🗺️</span> Algoritmo Clínico Parcial
          </h3>
          <span style={{ fontSize: '11px', color: 'var(--ink-secondary)' }}>
            Nodo resaltado: concepto clave de este capítulo
          </span>
        </div>

        {routeData?.nodes && routeData.nodes.length > 0 ? (
          <AlgorithmRenderer
            nodes={routeData.nodes}
            edges={routeData.edges || []}
            partialNodeIds={partialConfig.partialIds.length > 0 ? partialConfig.partialIds : undefined}
            highlightNodeId={partialConfig.highlightId}
            title={`Algoritmo hasta el Capítulo ${currentChapter.position}`}
          />
        ) : (
          <p style={{ color: 'var(--ink-secondary)', fontSize: '13px', margin: 0 }}>
            El algoritmo clínico de este escenario se encuentra en revisión editorial.
          </p>
        )}
      </section>

      {/* 5. Fármacos Clave del Capítulo */}
      {currentChapter.drugs && currentChapter.drugs.length > 0 && (
        <section className={styles.cardSection}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>
              <span>💊</span> Fármacos del Capítulo
            </h3>
          </div>
          <div className={styles.drugsWrap}>
            {currentChapter.drugs.map(drug => (
              <DrugChip
                key={drug.id}
                name={drug.generic_name}
                emphasis={drug.emphasis}
                onClick={() => setSelectedDrug(drug)}
              />
            ))}
          </div>
        </section>
      )}

      {/* 6. Preguntas de Control del Capítulo (F5.3) */}
      {checkQuestions.length > 0 && (
        <section className={styles.cardSection} data-testid="chapter-check-section">
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Preguntas de Control</h3>
            <span className={styles.stepperProgressText}>
              {answeredCheckCount} / {checkQuestions.length} respondidas
            </span>
          </div>
          <div className={styles.checkQuestionsList}>
            {checkQuestions.map((cq, qIdx) => {
              const q = cq.question;
              const qId = q.id || `chk-${qIdx}`;
              const answered = answeredChecks[qId];
              const draft = draftLetters[qId];

              return (
                <div key={qId} className={styles.checkQuestionBlock} data-testid={`chapter-check-${qIdx + 1}`}>
                  <p className={styles.checkQuestionStem}>
                    {qIdx + 1}. {q.stem}
                  </p>
                  <div className={styles.checkOptionsList}>
                    {cq.options.map(opt => {
                      const letter = opt.letter || '';
                      let optState: 'default' | 'selected' | 'correct' | 'incorrect' = 'default';
                      if (answered) {
                        if (letter === answered.result.correct_letter) {
                          optState = 'correct';
                        } else if (letter === answered.selectedLetter) {
                          optState = 'incorrect';
                        }
                      } else if (draft === letter) {
                        optState = 'selected';
                      }

                      return (
                        <AnswerOption
                          key={letter}
                          letter={letter}
                          state={optState}
                          onClick={!answered ? () => { playTap(); setDraftLetters(prev => ({ ...prev, [qId]: letter })); } : undefined}
                        >
                          {opt.body}
                        </AnswerOption>
                      );
                    })}
                  </div>
                  {!answered && (
                    <div className={styles.checkSubmitRow}>
                      <Button
                        variant="primary"
                        onClick={() => handleAnswerCheckQuestion(qId)}
                        disabled={!draft || submittingQId === qId}
                      >
                        {submittingQId === qId ? 'Comprobando...' : 'Comprobar respuesta'}
                      </Button>
                    </div>
                  )}
                  {answered && answered.feedback && (
                    <div style={{ marginTop: 'var(--space-2)' }}>
                      <FeedbackPanel
                        correct={answered.result.is_correct}
                        verdict={answered.result.is_correct ? 'Respuesta correcta' : 'Revisa el concepto'}
                        xp={answered.result.xp_awarded}
                        guideline={q.guideline_ref || answered.feedback.guideline_ref || undefined}
                        rationale={answered.feedback.rationale}
                        others={answered.feedback.options
                          .filter(o => !o.is_correct)
                          .map(o => ({ letter: o.letter, text: o.explanation }))}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 7. Acciones de Cierre de Capítulo y Navegación */}
      <div className={styles.footerActions}>
        <div className={styles.completionCol}>
          {currentChapter.is_completed || justCompleted ? (
            <div className={styles.completionCelebration} data-testid="chapter-completed-badge">
              <div className={styles.completedBadge}>
                <span>✓</span> Capítulo Completado (+30 XP)
              </div>
              {nextChapter ? (
                <p className={styles.completionMessage}>
                  Excelente avance. Desbloqueaste el <strong>Nivel {nextChapter.position}</strong>: {nextChapter.title}.
                </p>
              ) : (
                <p className={styles.completionMessage}>
                  ¡Felicidades! Completaste todos los capítulos de esta ruta.
                </p>
              )}
            </div>
          ) : (
            <button
              type="button"
              className={styles.completeBtn}
              onClick={handleCompleteChapter}
              disabled={completing || !allChecksAnswered}
              data-testid="complete-chapter-btn"
            >
              {completing
                ? 'Guardando progreso...'
                : !allChecksAnswered
                ? `Responde las preguntas de control (${answeredCheckCount}/${checkQuestions.length})`
                : 'Completar Capítulo (+30 XP)'}
            </button>
          )}
        </div>

        <div className={styles.navArrowsGroup}>
          <button
            type="button"
            className={styles.navArrowBtn}
            onClick={() => handleStepClick(chapters[currentIndex - 1].position)}
            disabled={!hasPrevious}
            data-testid="prev-chapter-btn"
          >
            ← Anterior
          </button>
          <button
            type="button"
            className={`${styles.navArrowBtn} ${hasNext ? styles.navArrowPrimary : ''}`}
            onClick={handleAdvanceNextSection}
            disabled={!hasNext}
            data-testid="next-chapter-btn"
          >
            {currentChapter.is_completed || justCompleted ? 'Pasar al siguiente nivel →' : 'Siguiente →'}
          </button>
        </div>
      </div>
      {/* 7. Cierre de Ruta (F5.4) cuando toda la Ruta está completada */}
      {chapters.length > 0 && chapters.every(ch => ch.is_completed) && (
        <section className={styles.routeClosureCard} data-testid="route-closure-card">
          <div className={styles.sectionHeader}>
            <h3 className={styles.sectionTitle}>Ruta Completada · {routeData.scenario.name}</h3>
            <span className={styles.completedBadge}>
              {chapters.length}/{chapters.length} Capítulos
            </span>
          </div>
          <p className={styles.routeClosureText}>
            Has revisado la evolución histórica y los ensayos pivotales de este escenario. Consolida el algoritmo
            practicando casos clínicos en ambos entornos de recursos o repasando las flashcards.
          </p>
          <div className={styles.routeClosureActions}>
            {onOpenFullAlgorithm && (
              <Button variant="secondary" onClick={onOpenFullAlgorithm}>
                Ver algoritmo completo
              </Button>
            )}
            {onPracticeCases && (
              <Button variant="primary" onClick={onPracticeCases}>
                Practicar casos de este escenario
              </Button>
            )}
            {onPracticeFlashcards && (
              <Button variant="secondary" onClick={onPracticeFlashcards}>
                Repasar flashcards
              </Button>
            )}
          </div>
        </section>
      )}

      {/* Sheet lateral de detalle de fármaco (F5.3) */}
      <Sheet
        isOpen={Boolean(selectedDrug)}
        onClose={() => setSelectedDrug(null)}
        title={selectedDrug?.generic_name || 'Detalle farmacológico'}
      >
        {selectedDrug && (
          <div className={styles.drugSheetBody} data-testid="drug-detail-sheet">
            <div className={styles.drugSheetMeta}>
              <TierBadge tier={selectedDrug.tier_primary === 3 ? 3 : 1} />
              {selectedDrug.brand_name_ref && (
                <span className={styles.drugBrandRef}>Ref.: {selectedDrug.brand_name_ref}</span>
              )}
            </div>
            <div className={styles.drugSheetField}>
              <span className={styles.drugSheetLabel}>Mecanismo de acción</span>
              <p className={styles.drugSheetValue}>
                {selectedDrug.mechanism_action || 'Descripción mecanística en catálogo farmacológico.'}
              </p>
            </div>
            <div className={styles.drugSheetField}>
              <span className={styles.drugSheetLabel}>Entorno clínico</span>
              <p className={styles.drugSheetValue}>
                {selectedDrug.tier_primary === 3
                  ? 'Disponible en Recursos limitados y Recursos óptimos.'
                  : 'Disponible en Recursos óptimos.'}
              </p>
            </div>
          </div>
        )}
      </Sheet>

      {chapterToast && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100 }}>
          <Toast tone="success" actionLabel="Cerrar" onAction={() => setChapterToast(null)}>
            {chapterToast}
          </Toast>
        </div>
      )}
    </div>
  );
}

export default ChapterReader;
