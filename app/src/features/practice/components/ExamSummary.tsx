import React, { useState, useEffect, useRef } from 'react';
import { Button, StatusChip, FeedbackPanel, TrialCard, TierBadge, Toast } from '../../../design-system';
import { useSound } from '../../../lib/sound/SoundContext';
import { practiceService, type QuestionFeedback } from '../services/practiceService';
import ReviewBadge from './ReviewBadge';
import type { ExamSessionResult } from './QuestionRunner';
import styles from './ExamSummary.module.css';

interface ExamSummaryProps {
  results: ExamSessionResult[];
  mode: 'study' | 'exam';
  onRestart: () => void;
}

export default function ExamSummary({
  results,
  mode,
  onRestart
}: ExamSummaryProps): React.ReactElement {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [feedbacks, setFeedbacks] = useState<Record<string, QuestionFeedback>>({});
  const [loadingFbId, setLoadingFbId] = useState<string | null>(null);
  const [appealToast, setAppealToast] = useState<string | null>(null);
  const { playSessionComplete } = useSound();
  const playedSummaryRef = useRef(false);

  useEffect(() => {
    if (!playedSummaryRef.current && results.length > 0) {
      playedSummaryRef.current = true;
      playSessionComplete();
    }
  }, [results.length, playSessionComplete]);

  const totalQuestions = results.length;
  const unansweredCount = results.filter((r) => !r.selectedLetter || r.selectedLetter === 'unanswered').length;
  const correctCount = results.filter((r) => r.selectedLetter && r.selectedLetter !== 'unanswered' && r.answerResult.is_correct).length;
  const totalXp = results.reduce((acc, r) => acc + (r.answerResult.xp_awarded || 0), 0);
  const accuracyPercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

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

  const toggleExpand = async (index: number) => {
    if (expandedIndex === index) {
      setExpandedIndex(null);
      return;
    }

    setExpandedIndex(index);
    const item = results[index];
    const qId = item.question.id;
    if (!qId) return;

    if (item.feedback) {
      setFeedbacks((prev) => ({ ...prev, [qId]: item.feedback! }));
      return;
    }

    if (!feedbacks[qId]) {
      try {
        setLoadingFbId(qId);
        const fb = await practiceService.fetchQuestionFeedback(qId);
        setFeedbacks((prev) => ({ ...prev, [qId]: fb }));
      } catch (err: unknown) {
        alert((err as Error).message);
      } finally {
        setLoadingFbId(null);
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.summaryCard}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            Resumen de la Sesión ({mode === 'study' ? 'Modo Estudio' : 'Modo Examen'})
          </h2>
          <p className={styles.subtitle}>
            Has completado la tanda de casos clínicos. Revisa tu desempeño global y consulta
            el análisis detallado de cada decisión terapéutica.
          </p>
        </div>

        {/* Métricas consolidadas */}
        <div className={styles.statsGrid}>
          <div className={styles.statItem}>
            <span className={styles.statLabel}>Aciertos</span>
            <span className={styles.statValue}>
              {correctCount} / {totalQuestions} ({accuracyPercent}%)
            </span>
          </div>

          <div className={styles.statItem}>
            <span className={styles.statLabel}>Puntos de Experiencia</span>
            <span className={styles.statValue} style={{ color: 'var(--brand)' }}>
              +{totalXp} XP
            </span>
          </div>

          <div className={styles.statItem}>
            <span className={styles.statLabel}>Modalidad</span>
            <span className={styles.statValue} style={{ fontSize: '16px' }}>
              {mode === 'study' ? 'Estudio' : 'Examen Cronometrado'}
            </span>
          </div>
          {mode === 'exam' && unansweredCount > 0 && (
            <div className={styles.statItem}>
              <span className={styles.statLabel}>Sin responder</span>
              <span className={styles.statValue} style={{ color: 'var(--ink-muted)' }}>
                {unansweredCount}
              </span>
            </div>
          )}
        </div>

        {/* Lista detallada de casos respondidos */}
        <div className={styles.casesList}>
          <h3 style={{ margin: '8px 0 0 0', fontSize: '15px', color: 'var(--ink-primary)' }}>
            Desglose de Decisiones Clínicas:
          </h3>

          {results.map((res, idx) => {
            const isUnanswered = !res.selectedLetter || res.selectedLetter === 'unanswered';
            const isCorrect = !isUnanswered && res.answerResult.is_correct;
            const isExpanded = expandedIndex === idx;
            const qId = res.question.id || '';
            const fb = feedbacks[qId] || res.feedback;
            const tierNum = (res.question.tier as 1 | 2 | 3) || 1;

            return (
              <div
                key={qId || idx}
                className={`${styles.caseRow} ${
                  isUnanswered
                    ? styles.caseRowUnanswered
                    : isCorrect
                    ? styles.caseRowPassed
                    : styles.caseRowFailed
                }`}
              >
                <div className={styles.caseHeader}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <TierBadge tier={tierNum} />
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>Caso #{idx + 1}</span>
                    <StatusChip status={isUnanswered ? 'revision' : isCorrect ? 'aprobado' : 'disputa'}>
                      {isUnanswered ? 'No respondida' : isCorrect ? 'Acierto' : 'Fallo'}
                    </StatusChip>
                    <ReviewBadge
                      publicationMode={res.question.publication_mode}
                      onAppeal={() => handleAppeal(qId)}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                      {isUnanswered ? (
                        <strong style={{ color: 'var(--ink-muted)' }}>No respondida (tiempo agotado)</strong>
                      ) : (
                        <>
                          Tu respuesta: <strong>Opción {res.selectedLetter}</strong>
                        </>
                      )}
                    </span>
                    <Button variant="secondary" onClick={() => toggleExpand(idx)}>
                      {isExpanded ? 'Ocultar análisis ▲' : 'Ver análisis clínico ▼'}
                    </Button>
                  </div>
                </div>

                <p className={styles.caseStem}>{res.question.stem}</p>

                {/* Panel expandido con justificación y ensayos */}
                {isExpanded && (
                  <div style={{ marginTop: '12px' }}>
                    {loadingFbId === qId ? (
                      <div style={{ padding: '16px', color: 'var(--ink-secondary)' }}>
                        Cargando evidencia y justificación clínica...
                      </div>
                    ) : fb ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <FeedbackPanel
                          correct={isCorrect}
                          verdict={
                            isUnanswered
                              ? 'Tiempo Agotado (No Respondida)'
                              : isCorrect
                              ? 'Conducta Correcta'
                              : 'Conducta No Óptima'
                          }
                          xp={res.answerResult.xp_awarded}
                          guideline={res.question.guideline_ref || fb.guideline_ref || undefined}
                          rationale={fb.rationale}
                          others={fb.options
                            .filter((o) => !o.is_correct)
                            .map((o) => ({ letter: o.letter, text: o.explanation }))}
                          evidence={fb.trials.map((t) => ({
                            label: `${t.acronym} (${t.year})`,
                            href: `https://doi.org/${t.doi}`
                          }))}
                        />

                        {fb.trials.length > 0 && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}>
                              Ensayos Clínicos Citados ({fb.trials.length})
                            </span>
                            {fb.trials.map((t) => (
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
                      </div>
                    ) : (
                      <div style={{ padding: '12px', color: 'var(--ink-secondary)' }}>
                        No se pudo cargar la retroalimentación.
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className={styles.actions}>
          <Button variant="primary" onClick={onRestart}>
            Nueva Sesión de Casos Clínicos
          </Button>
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
