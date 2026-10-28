import React from 'react';
import { TierBadge, StatusChip, Flashcard } from '../../../design-system';
import type { QuestionDetail, TrialDetail, FlashcardDetail } from '../services/adminService';
import styles from './PieceResidentPreview.module.css';

interface PieceResidentPreviewProps {
  entityType: string;
  data: QuestionDetail | TrialDetail | FlashcardDetail | null;
  isLoading?: boolean;
}

export default function PieceResidentPreview({
  entityType,
  data,
  isLoading
}: PieceResidentPreviewProps): React.ReactElement {
  if (isLoading || !data) {
    return (
      <div className={styles.container}>
        <div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>
          {isLoading ? 'Cargando vista previa...' : 'Selecciona una pieza para ver su detalle.'}
        </div>
      </div>
    );
  }

  if (entityType === 'questions' && 'stem' in data) {
    const q = data as QuestionDetail;
    const tierNum = (q.tier as 1 | 2 | 3) || 1;
    const options = q.question_options || [];

    return (
      <div className={styles.container}>
        {q.status === 'draft_ai' && (
          <div style={{ padding: '8px 12px', backgroundColor: '#fffbeb', border: '1px solid #fef3c7', color: '#b45309', fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
            ⚠️ Pendiente de verificar tras edición
          </div>
        )}
        <div className={styles.pieceHeader}>
          <div className={styles.headerMeta}>
            <TierBadge tier={tierNum} />
            <span className={styles.competencyTag}>{q.competency}</span>
            <span style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>Dificultad {q.difficulty}/3</span>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>Versión v{q.version}</span>
        </div>

        {q.vignette && (
          <div className={styles.vignetteCard}>
            <strong style={{ display: 'block', marginBottom: '4px' }}>Caso Clínico:</strong>
            {q.vignette}
          </div>
        )}

        <h3 className={styles.stemTitle}>{q.stem}</h3>

        <div className={styles.optionsList}>
          {options.map((opt) => (
            <div
              key={opt.letter}
              className={`${styles.optionReviewBlock} ${opt.is_correct ? styles.optionCorrect : ''}`}
            >
              <div className={styles.optionHeader}>
                <span className={`${styles.letterBadge} ${opt.is_correct ? styles.letterCorrect : ''}`}>
                  {opt.letter}
                </span>
                <span className={styles.optionBody}>{opt.body}</span>
                {opt.is_correct && <StatusChip status="aprobado">Correcta</StatusChip>}
              </div>

              {opt.explanation && (
                <div className={styles.optionExplanation}>
                  <strong>Justificación opción:</strong> {opt.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {q.rationale && (
          <div className={styles.rationaleCard}>
            <span className={styles.rationaleHeading}>Justificación Global y Evidencia</span>
            <p className={styles.rationaleBody}>{q.rationale}</p>
          </div>
        )}

        {q.guideline_ref && (
          <div className={styles.guidelineRef}>
            <strong>Guía de referencia:</strong> {q.guideline_ref}
          </div>
        )}
      </div>
    );
  }

  if (entityType === 'trials' && 'acronym' in data) {
    const t = data as TrialDetail;
    const arms = t.trial_arms || [];
    return (
      <div className={styles.container}>
        <div className={styles.pieceHeader}>
          <div>
            <h3 style={{ margin: 0, fontSize: '18px' }}>
              {t.acronym} ({t.year})
            </h3>
            <span style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>{t.title}</span>
          </div>
          <StatusChip status={t.doi_verified ? 'aprobado' : 'disputa'}>
            {t.doi_verified ? 'DOI Verificado' : 'DOI Pendiente'}
          </StatusChip>
        </div>

        <div className={styles.trialGrid}>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Fase</span>
            <span className={styles.trialValue}>{t.phase || 'N/A'}</span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Pacientes (N)</span>
            <span className={styles.trialValue}>{t.n || 'N/A'}</span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Endpoint Primario</span>
            <span className={styles.trialValue}>{t.primary_endpoint || 'N/A'}</span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Hazard Ratio (HR)</span>
            <span className={styles.trialValue}>
              {t.hr !== null ? `${t.hr} (IC 95%: ${t.ci_low ?? '?'}-${t.ci_high ?? '?'})` : 'N/A'}
            </span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>p-value</span>
            <span className={styles.trialValue}>{t.p_value || 'N/A'}</span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>DOI</span>
            <span className={styles.trialValue}>{t.doi}</span>
          </div>
        </div>

        {t.population && (
          <div>
            <span className={styles.trialLabel}>Población:</span>
            <p style={{ margin: '4px 0', fontSize: '14px' }}>{t.population}</p>
          </div>
        )}

        {t.key_results && (
          <div className={styles.vignetteCard}>
            <span className={styles.trialLabel}>Resultados Clave:</span>
            <p style={{ margin: '4px 0', fontSize: '14px' }}>{t.key_results}</p>
          </div>
        )}

        {t.practice_change && (
          <div className={styles.rationaleCard}>
            <span className={styles.rationaleHeading}>Cambio de Práctica</span>
            <p className={styles.rationaleBody}>{t.practice_change}</p>
          </div>
        )}

        {arms.length > 0 && (
          <div>
            <span className={styles.trialLabel}>Brazos de Tratamiento:</span>
            <ul style={{ margin: '4px 0', paddingLeft: '20px', fontSize: '14px' }}>
              {arms.map((arm) => (
                <li key={arm.id}>
                  <strong>{arm.label}:</strong> {arm.description} {arm.is_control && '(Control)'}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  if (entityType === 'flashcards' && 'front' in data) {
    const f = data as FlashcardDetail;
    return (
      <div className={styles.container}>
        <div className={styles.pieceHeader}>
          <span className={styles.competencyTag}>Mazo: {f.deck}</span>
          <span style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>Versión v{f.version}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Flashcard
            side="front"
            question={f.front}
            answer={f.back}
            detail={f.detail || undefined}
            category={f.deck}
          />
          <Flashcard
            side="back"
            question={f.front}
            answer={f.back}
            detail={f.detail || undefined}
            category={f.deck}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <pre style={{ fontSize: '12px' }}>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
