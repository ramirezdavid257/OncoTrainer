import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Button,
  TierBadge,
  AnswerOption,
  FeedbackPanel,
  TrialCard,
  ProgressBar,
  Toast
} from '../../../design-system';
import { Icon } from '../../../design-system/icons/Icon';
import { useSound } from '../../../lib/sound/SoundContext';
import { useTheme } from '../../../lib/theme/ThemeContext';
import {
  practiceService,
  type QuestionWithPublicOptions,
  type QuestionPublicRow,
  type AnswerResult,
  type QuestionFeedback
} from '../services/practiceService';
import ReviewBadge from './ReviewBadge';
import { MOLECULAR_SUBTYPE_LABELS, type MolecularSubtypeKey } from '../constants/molecularSubtypes';
import styles from './QuestionRunner.module.css';

export interface ExamSessionResult {
  question: QuestionPublicRow;
  selectedLetter: string | null;
  answerResult: AnswerResult;
  feedback?: QuestionFeedback;
}

interface QuestionRunnerProps {
  questions: QuestionWithPublicOptions[];
  mode: 'study' | 'exam';
  onFinishSession: (results: ExamSessionResult[]) => void;
  onExit: () => void;
}

export default function QuestionRunner({
  questions,
  mode,
  onFinishSession,
  onExit
}: QuestionRunnerProps): React.ReactElement {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnswerResult | null>(null);
  const [currentFeedback, setCurrentFeedback] = useState<QuestionFeedback | null>(null);
  const [sessionResults, setSessionResults] = useState<ExamSessionResult[]>([]);
  const [appealToast, setAppealToast] = useState<string | null>(null);

  const { soundEnabled, toggleSound, playSuccess, playError } = useSound();
  const { isDark, setTheme } = useTheme();

  // Temporizador para Modo Examen (90s por pregunta)
  const [timeLeft, setTimeLeft] = useState(90);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const currentItem = questions[currentIndex];
  const q = currentItem?.question;
  const options = useMemo(() => currentItem?.options || [], [currentItem]);
  const tierNum = (q?.tier as 1 | 2 | 3) || 1;

  const handleAppeal = async (questionId?: string) => {
    if (!questionId) return;
    try {
      await practiceService.recordAppealIntent(questionId);
      setAppealToast('Apelación registrada para revisión');
      setTimeout(() => setAppealToast(null), 4000);
    } catch {
      setAppealToast('Apelación registrada para revisión');
      setTimeout(() => setAppealToast(null), 4000);
    }
  };

  // Manejo de envío con retroalimentación sonora y háptica
  const handleSubmit = useCallback(async () => {
    if (!selectedLetter || !q?.id || isSubmitting) return;

    try {
      setIsSubmitting(true);
      const timeSpent = Date.now() - startTimeRef.current;

      const res = await practiceService.submitAnswer(
        q.id,
        selectedLetter,
        mode,
        undefined,
        timeSpent
      );
      setCurrentResult(res);

      // Disparar audio y háptica según resultado
      if (res.is_correct) {
        playSuccess();
      } else {
        playError();
      }

      if (mode === 'study') {
        const fb = await practiceService.fetchQuestionFeedback(q.id);
        setCurrentFeedback(fb);
      } else {
        const updatedResults = [
          ...sessionResults,
          {
            question: q,
            selectedLetter,
            answerResult: res
          }
        ];
        setSessionResults(updatedResults);

        if (currentIndex + 1 < questions.length) {
          setCurrentIndex((prev) => prev + 1);
          setSelectedLetter(null);
          setCurrentResult(null);
          setCurrentFeedback(null);
          setTimeLeft(90);
          startTimeRef.current = Date.now();
        } else {
          onFinishSession(updatedResults);
        }
      }
    } catch (err: unknown) {
      alert((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  }, [selectedLetter, q, isSubmitting, mode, sessionResults, currentIndex, questions.length, onFinishSession, playSuccess, playError]);

  useEffect(() => {
    if (mode === 'exam' && !currentResult) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) clearInterval(timerRef.current);
      };
    }
  }, [mode, currentIndex, currentResult]);

  useEffect(() => {
    if (mode === 'exam' && timeLeft === 0 && !currentResult) {
      if (selectedLetter) {
        handleSubmit();
      } else if (q) {
        const unansweredResult: ExamSessionResult = {
          question: q,
          selectedLetter: null,
          answerResult: {
            is_correct: false,
            correct_letter: '',
            xp_awarded: 0,
            real_outcome: null
          }
        };
        const updatedResults = [...sessionResults, unansweredResult];
        setSessionResults(updatedResults);

        if (currentIndex + 1 < questions.length) {
          setCurrentIndex((prev) => prev + 1);
          setSelectedLetter(null);
          setCurrentResult(null);
          setCurrentFeedback(null);
          setTimeLeft(90);
          startTimeRef.current = Date.now();
        } else {
          onFinishSession(updatedResults);
        }
      }
    }
  }, [timeLeft, mode, currentResult, selectedLetter, q, sessionResults, currentIndex, questions.length, handleSubmit, onFinishSession]);

  const handleNextInStudyMode = () => {
    if (!q || !selectedLetter || !currentResult) return;

    const updatedResults = [
      ...sessionResults,
      {
        question: q,
        selectedLetter,
        answerResult: currentResult,
        feedback: currentFeedback || undefined
      }
    ];
    setSessionResults(updatedResults);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedLetter(null);
      setCurrentResult(null);
      setCurrentFeedback(null);
      startTimeRef.current = Date.now();
    } else {
      onFinishSession(updatedResults);
    }
  };

  if (!currentItem) {
    return <div className={styles.container}>No hay preguntas disponibles.</div>;
  }

  const progressPercent = Math.round(((currentIndex + (currentResult ? 1 : 0)) / questions.length) * 100);

  return (
    <div className={styles.container}>
      {/* Barra superior de progreso, temporizador y controles rápidos */}
      <div className={styles.topBar}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, flexWrap: 'wrap' }}>
          <Button variant="secondary" onClick={onExit}>
            Abandonar
          </Button>
          <span className={styles.counter}>
            Caso {currentIndex + 1} de {questions.length} ({mode === 'study' ? 'Modo Estudio' : 'Modo Examen'})
          </span>
          <div style={{ width: '120px' }}>
            <ProgressBar value={progressPercent} />
          </div>
        </div>

        <div className={styles.topBarRight}>
          {mode === 'exam' && (
            <span className={`${styles.timer} ${timeLeft < 15 ? styles.timerWarning : ''}`}>
              ⏱ {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
          )}

          {/* Botones de sonido y tema */}
          <button
            type="button"
            className={`${styles.toolIconBtn} ${!soundEnabled ? styles.toolMuted : ''}`}
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Silenciar sonidos de feedback' : 'Activar sonidos de feedback'}
            title={soundEnabled ? 'Silenciar sonidos de feedback' : 'Activar sonidos de feedback'}
          >
            <Icon name={soundEnabled ? 'volume' : 'volumeMute'} size="sm" />
            <span className={styles.toolBtnText}>{soundEnabled ? 'Sonido' : 'Silencio'}</span>
          </button>

          <button
            type="button"
            className={styles.toolIconBtn}
            onClick={() => setTheme(isDark ? 'claro' : 'oscuro')}
            aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
          >
            <Icon name={isDark ? 'sun' : 'moon'} size="sm" />
          </button>
        </div>
      </div>

      {/* Tarjeta del caso clínico con distribución responsiva */}
      <div className={styles.caseCard}>
        <div className={styles.caseSplitLayout}>
          {/* Columna Izquierda: metadatos, viñeta clínica y pregunta (columna de lectura ergonómica) */}
          <div className={styles.caseLeftCol}>
            <div className={styles.caseHeader}>
              <div className={styles.caseMeta}>
                <TierBadge tier={tierNum} />
                {q.molecular_subtypes && q.molecular_subtypes.length > 0 && (
                  <div className={styles.subtypeBadgeGroup} data-testid="case-subtype-badges">
                    {q.molecular_subtypes.map((st) => (
                      <span key={st} className={styles.subtypeBadge} data-testid={`case-subtype-${st}`}>
                        {MOLECULAR_SUBTYPE_LABELS[st as MolecularSubtypeKey] || st}
                      </span>
                    ))}
                  </div>
                )}
                <span className={styles.competencyTag}>{q.competency || 'Decisión Clínica'}</span>
                <span style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                  Dificultad {q.difficulty || 2}/3
                </span>
              </div>

              <span style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                v{q.version || 1}
              </span>
            </div>

            {/* Distintivo de revisión clínica y botón de apelación */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', padding: '6px 0 10px 0', borderBottom: '1px solid var(--surface-subtle)' }}>
              <ReviewBadge
                publicationMode={q.publication_mode}
                onAppeal={() => handleAppeal(q.id)}
              />
            </div>

            {/* Viñeta clínica */}
            {q.vignette && (
              <div className={styles.vignetteCard}>
                <strong style={{ display: 'block', marginBottom: '6px' }}>Caso Clínico:</strong>
                <p className={styles.vignetteText}>{q.vignette}</p>
              </div>
            )}

            {/* Enunciado con contexto explícito */}
            <h3 className={styles.stem}>{q.stem}</h3>
          </div>

          {/* Columna Derecha: opciones con AnswerOption y retroalimentación */}
          <div className={styles.caseRightCol}>
            <div className={styles.optionsList}>
              {options.map((opt) => {
                const letter = opt.letter || '';
                let optState: 'default' | 'selected' | 'correct' | 'incorrect' = 'default';

                if (mode === 'study' && currentResult) {
                  if (letter === currentResult.correct_letter) {
                    optState = 'correct';
                  } else if (letter === selectedLetter) {
                    optState = 'incorrect';
                  }
                } else if (selectedLetter === letter) {
                  optState = 'selected';
                }

                return (
                  <AnswerOption
                    key={letter}
                    letter={letter}
                    state={optState}
                    onClick={!currentResult ? () => setSelectedLetter(letter) : undefined}
                  >
                    {opt.body}
                  </AnswerOption>
                );
              })}
            </div>

            {/* Barra de acción antes de responder */}
            {!currentResult && (
              <div className={styles.actionsBar}>
                <Button
                  variant="primary"
                  onClick={handleSubmit}
                  disabled={!selectedLetter || isSubmitting}
                  block
                >
                  {isSubmitting
                    ? 'Comprobando...'
                    : mode === 'study'
                    ? 'Confirmar y ver justificación'
                    : 'Confirmar y siguiente'}
                </Button>
              </div>
            )}

            {/* Feedback inmediato en Modo Estudio */}
            {mode === 'study' && currentResult && currentFeedback && (
              <div className={styles.feedbackSection}>
                <FeedbackPanel
                  correct={currentResult.is_correct}
                  verdict={currentResult.is_correct ? 'Conducta Correcta' : 'Conducta No Óptima'}
                  xp={currentResult.xp_awarded}
                  guideline={q.guideline_ref || currentFeedback.guideline_ref || undefined}
                  rationale={currentFeedback.rationale}
                  others={currentFeedback.options
                    .filter((o) => !o.is_correct)
                    .map((o) => ({ letter: o.letter, text: o.explanation }))}
                  evidence={currentFeedback.trials.map((t) => ({
                    label: `${t.acronym} (${t.year})`,
                    href: `https://doi.org/${t.doi}`
                  }))}
                />

                {/* Ensayos clínicos citados en tarjetas completas */}
                {currentFeedback.trials.length > 0 && (
                  <div className={styles.trialsSection}>
                    <h4 className={styles.sectionTitle}>
                      Ensayos Clínicos Citados como Respaldo ({currentFeedback.trials.length})
                    </h4>
                    {currentFeedback.trials.map((t) => (
                      <TrialCard
                        key={t.id}
                        name={t.acronym}
                        year={String(t.year)}
                        citation={t.citation || undefined}
                        doi={t.doi}
                      />
                    ))}
                  </div>
                )}

                <div className={styles.actionsBar}>
                  <Button variant="primary" block onClick={handleNextInStudyMode}>
                    {currentIndex + 1 < questions.length ? 'Siguiente caso clínico →' : 'Finalizar sesión y ver resumen'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {appealToast && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100 }}>
          <Toast tone="success" onAction={() => setAppealToast(null)} actionLabel="Cerrar">
            {appealToast}
          </Toast>
        </div>
      )}
    </div>
  );
}
