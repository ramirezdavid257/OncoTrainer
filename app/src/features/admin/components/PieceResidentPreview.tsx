import React from 'react';
import { TierBadge, StatusChip, Flashcard } from '../../../design-system';
import { MOLECULAR_SUBTYPE_LABELS, type MolecularSubtypeKey } from '../../practice/constants/molecularSubtypes';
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
            {q.molecular_subtypes && q.molecular_subtypes.length > 0 && (
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }} data-testid="preview-subtypes">
                {q.molecular_subtypes.map((st) => (
                  <span
                    key={st}
                    style={{
                      padding: '2px 8px',
                      backgroundColor: 'var(--surface-subtle)',
                      border: '1px solid var(--surface-border)',
                      borderRadius: 'var(--radius-micro)',
                      fontSize: '11px',
                      fontWeight: 600,
                      color: 'var(--ink-primary)'
                    }}
                  >
                    {MOLECULAR_SUBTYPE_LABELS[st as MolecularSubtypeKey] || st}
                  </span>
                ))}
              </div>
            )}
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
    const ciPct = t.ci_level || 95;

    return (
      <div className={styles.container}>
        {t.status === 'draft_ai' && (
          <div style={{ padding: '8px 12px', backgroundColor: '#fffbeb', border: '1px solid #fef3c7', color: '#b45309', fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
            ⚠️ Pendiente de verificar tras edición
          </div>
        )}

        <div className={styles.pieceHeader}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h3 style={{ margin: 0, fontSize: '20px', color: '#0f172a' }}>
                {t.acronym} ({t.year})
              </h3>
            </div>
            <h4 style={{ margin: '0 0 6px 0', fontSize: '14px', fontWeight: 500, color: '#1e293b' }}>
              {t.title}
            </h4>
            {t.citation && (
              <div style={{ fontSize: '12px', color: '#64748b', fontStyle: 'italic', marginBottom: '4px' }}>
                <strong>Revista / Cita:</strong> {t.citation}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
            <StatusChip status={t.doi_verified ? 'aprobado' : 'disputa'}>
              {t.doi_verified ? 'DOI Verificado' : 'DOI Pendiente'}
            </StatusChip>
            <span style={{ fontSize: '11px', color: '#64748b' }}>v{t.version}</span>
          </div>
        </div>

        {/* Enlaces oficiales externos */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', padding: '10px 12px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '2px', fontSize: '13px', margin: '8px 0 16px 0' }}>
          <div>
            <strong style={{ color: '#334155' }}>DOI: </strong>
            <a
              href={`https://doi.org/${t.doi}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#1f4e79', textDecoration: 'underline', wordBreak: 'break-all' }}
            >
              https://doi.org/{t.doi}
            </a>
          </div>
          <div>
            <strong style={{ color: '#334155' }}>PMID: </strong>
            {t.pmid ? (
              <a
                href={`https://pubmed.ncbi.nlm.nih.gov/${t.pmid}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1f4e79', textDecoration: 'underline' }}
              >
                {t.pmid} (PubMed)
              </a>
            ) : (
              <span style={{ color: '#94a3b8' }}>Sin PMID registrado</span>
            )}
          </div>
        </div>

        {/* Resumen Metodológico y Estadístico */}
        <div className={styles.trialGrid}>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Fase</span>
            <span className={styles.trialValue}>{t.phase || 'N/A'}</span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Pacientes (N)</span>
            <span className={styles.trialValue} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {t.n || 'N/A'}
            </span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Endpoint Primario</span>
            <span className={styles.trialValue}>{t.primary_endpoint || 'N/A'}</span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Hazard Ratio (HR)</span>
            <span className={styles.trialValue} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {t.hr !== null ? `${t.hr} (IC ${ciPct}%: ${t.ci_low ?? '?'}-${t.ci_high ?? '?'})` : 'N/A'}
            </span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>p-value</span>
            <span className={styles.trialValue} style={{ fontVariantNumeric: 'tabular-nums' }}>
              {t.p_value || 'N/A'}
            </span>
          </div>
          <div className={styles.trialField}>
            <span className={styles.trialLabel}>Nivel de Confianza</span>
            <span className={styles.trialValue}>IC {ciPct} %</span>
          </div>
        </div>

        {t.population && (
          <div style={{ marginTop: '12px' }}>
            <span className={styles.trialLabel}>Población:</span>
            <p style={{ margin: '4px 0', fontSize: '14px', lineHeight: '1.45', color: '#1e293b' }}>
              {t.population}
            </p>
          </div>
        )}

        {t.design && (
          <div style={{ marginTop: '12px' }}>
            <span className={styles.trialLabel}>Diseño del Estudio y Seguimiento:</span>
            <p style={{ margin: '4px 0', fontSize: '14px', lineHeight: '1.45', color: '#1e293b' }}>
              {t.design}
            </p>
          </div>
        )}

        {/* Brazos de Tratamiento y Resultados por Brazo */}
        {arms.length > 0 && (
          <div style={{ marginTop: '16px' }}>
            <span className={styles.trialLabel}>Brazos de Tratamiento y Cifras Estadísticas:</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '6px' }}>
              {arms.map((arm) => (
                <div
                  key={arm.id}
                  style={{
                    padding: '10px 14px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '2px',
                    backgroundColor: arm.is_control ? '#f8fafc' : '#ffffff'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <strong style={{ fontSize: '14px', color: '#0f172a' }}>
                      {arm.label} {arm.is_control && <span style={{ color: '#64748b', fontWeight: 'normal' }}>(Brazo Control)</span>}
                    </strong>
                    {!arm.is_control && t.hr !== null && (
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#047857', fontVariantNumeric: 'tabular-nums' }}>
                        HR {t.hr} (IC {ciPct}%: {t.ci_low ?? '?'}-{t.ci_high ?? '?'}), p {t.p_value ?? 'N/A'}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: '13px', color: '#334155', lineHeight: '1.4' }}>
                    {arm.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {t.key_results && (
          <div className={styles.vignetteCard} style={{ marginTop: '16px' }}>
            <span className={styles.trialLabel}>Resultados Clave:</span>
            <p style={{ margin: '4px 0', fontSize: '14px', lineHeight: '1.45', color: '#1e293b' }}>
              {t.key_results}
            </p>
          </div>
        )}

        {t.practice_change && (
          <div className={styles.rationaleCard} style={{ marginTop: '16px' }}>
            <span className={styles.rationaleHeading}>Cambio de Práctica Clínica</span>
            <p className={styles.rationaleBody}>{t.practice_change}</p>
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
