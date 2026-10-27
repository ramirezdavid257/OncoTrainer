import React from 'react';
import type { VerificationCheckRow, ReviewEventRow, QuestionDetail, TrialDetail, FlashcardDetail } from '../services/adminService';
import styles from './PieceMetadataAndChecks.module.css';

interface PieceMetadataAndChecksProps {
  checks: VerificationCheckRow[];
  events: ReviewEventRow[];
  pieceData: QuestionDetail | TrialDetail | FlashcardDetail | null;
  isLoading?: boolean;
}

export default function PieceMetadataAndChecks({
  checks,
  events,
  pieceData,
  isLoading
}: PieceMetadataAndChecksProps): React.ReactElement {
  if (isLoading) {
    return <div className={styles.container}>Cargando comprobaciones...</div>;
  }

  const blockChecks = checks.filter((c) => c.severity === 'block');
  const warnChecks = checks.filter((c) => c.severity === 'warn');

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const genJob = (pieceData as any)?.generation_job;

  return (
    <div className={styles.container}>
      {/* 1. Ensayos y fuentes asociadas */}
      {pieceData && 'trials' in pieceData && pieceData.trials && pieceData.trials.length > 0 && (
        <div className={styles.sectionCard}>
          <h4 className={styles.sectionTitle}>Ensayos Citados ({pieceData.trials.length})</h4>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px' }}>
            {pieceData.trials.map((t) => (
              <li key={t.id} style={{ marginBottom: '4px' }}>
                <strong>{t.acronym}</strong>: {t.name} (DOI: {t.doi}) —{' '}
                <span style={{ color: t.status === 'published' ? '#047857' : '#b45309', fontWeight: 600 }}>
                  {t.status === 'published' ? 'Publicado' : 'Borrador'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 2. Verificaciones Bloqueantes */}
      <div className={styles.sectionCard}>
        <h4 className={styles.sectionTitle}>Controles Bloqueantes ({blockChecks.length})</h4>
        {blockChecks.length === 0 ? (
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Sin controles de bloqueo registrados.</div>
        ) : (
          <div className={styles.checksList}>
            {blockChecks.map((c) => {
              const detailStr =
                typeof c.detail === 'object' && c.detail !== null
                  ? (c.detail as { message?: string; reason?: string }).message ||
                    (c.detail as { message?: string; reason?: string }).reason ||
                    JSON.stringify(c.detail)
                  : String(c.detail);

              return (
                <div
                  key={c.id}
                  className={`${styles.checkItem} ${c.passed ? styles.checkPassed : styles.checkFailedBlock}`}
                >
                  <div className={styles.checkHeader}>
                    <span className={styles.checkName}>{c.check_name}</span>
                    <span style={{ color: c.passed ? '#047857' : '#b91c1c' }}>
                      {c.passed ? 'PASA' : 'FALLA (BLOCK)'}
                    </span>
                  </div>
                  {detailStr && detailStr !== '{}' && <div className={styles.checkDetail}>{detailStr}</div>}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. Advertencias */}
      {warnChecks.length > 0 && (
        <div className={styles.sectionCard}>
          <h4 className={styles.sectionTitle}>Advertencias ({warnChecks.length})</h4>
          <div className={styles.checksList}>
            {warnChecks.map((c) => {
              const detailStr =
                typeof c.detail === 'object' && c.detail !== null
                  ? (c.detail as { message?: string; reason?: string }).message ||
                    (c.detail as { message?: string; reason?: string }).reason ||
                    JSON.stringify(c.detail)
                  : String(c.detail);

              return (
                <div
                  key={c.id}
                  className={`${styles.checkItem} ${c.passed ? styles.checkPassed : styles.checkFailedWarn}`}
                >
                  <div className={styles.checkHeader}>
                    <span className={styles.checkName}>{c.check_name}</span>
                    <span style={{ color: c.passed ? '#047857' : '#b45309' }}>
                      {c.passed ? 'PASA' : 'ADVERTENCIA'}
                    </span>
                  </div>
                  {detailStr && detailStr !== '{}' && <div className={styles.checkDetail}>{detailStr}</div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 4. Datos del Job de IA */}
      {genJob && (
        <div className={styles.sectionCard}>
          <h4 className={styles.sectionTitle}>Metadatos del Job de Generación</h4>
          <div className={styles.metaRow}>
            <span>Modelo:</span>
            <span className={styles.metaValue}>{genJob.model || 'N/A'}</span>
          </div>
          <div className={styles.metaRow}>
            <span>Plantilla:</span>
            <span className={styles.metaValue}>{genJob.prompt_version || 'N/A'}</span>
          </div>
          <div className={styles.metaRow}>
            <span>Fecha creación:</span>
            <span className={styles.metaValue}>
              {genJob.created_at ? new Date(genJob.created_at).toLocaleString() : 'N/A'}
            </span>
          </div>
        </div>
      )}

      {/* 5. Historial de Eventos de Revisión */}
      <div className={styles.sectionCard}>
        <h4 className={styles.sectionTitle}>Historial de Revisión ({events.length})</h4>
        {events.length === 0 ? (
          <div style={{ fontSize: '12px', color: '#6b7280' }}>Sin eventos de revisión previos.</div>
        ) : (
          <div className={styles.eventTimeline}>
            {events.map((ev) => (
              <div key={ev.id} className={styles.eventItem}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600 }}>
                  <span>
                    {ev.from_status || 'origen'} &rarr; {ev.to_status}
                  </span>
                  <span style={{ fontSize: '11px', color: '#6b7280' }}>
                    {new Date(ev.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {ev.note && <div style={{ color: '#334155', fontStyle: 'italic' }}>&ldquo;{ev.note}&rdquo;</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
