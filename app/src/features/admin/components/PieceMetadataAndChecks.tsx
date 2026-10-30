import React from 'react';
import type {
  VerificationCheckRow,
  ReviewEventRow,
  QuestionDetail,
  TrialDetail,
  FlashcardDetail
} from '../services/adminService';
import styles from './PieceMetadataAndChecks.module.css';

interface PieceMetadataAndChecksProps {
  checks: VerificationCheckRow[];
  events: ReviewEventRow[];
  pieceData: QuestionDetail | TrialDetail | FlashcardDetail | null;
  isLoading?: boolean;
}

function highlightNumbersInAbstract(abstractText: string, targets: string[]): React.ReactNode[] {
  if (!abstractText || targets.length === 0) return [abstractText];

  const uniqueTargets = Array.from(new Set(targets.map((t) => t.trim()).filter(Boolean)))
    .sort((a, b) => b.length - a.length);

  if (uniqueTargets.length === 0) return [abstractText];

  const escaped = uniqueTargets.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const regex = new RegExp(`(?<=^|[^0-9.])(${escaped})(?=[^0-9.]|$)`, 'gi');

  const parts = abstractText.split(regex);
  return parts.map((part, i) => {
    const isTarget = uniqueTargets.some((t) => t.toLowerCase() === part.toLowerCase());
    if (isTarget) {
      return (
        <mark
          key={i}
          style={{
            backgroundColor: '#fef08a',
            color: '#854d0e',
            fontWeight: 700,
            padding: '1px 3px',
            borderRadius: '2px',
            border: '1px solid #fde047'
          }}
          title="Cifra estadística verificada"
        >
          {part}
        </mark>
      );
    }
    return part;
  });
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

  const isTrial = pieceData && 'acronym' in pieceData;
  const trialData = isTrial ? (pieceData as TrialDetail) : null;
  const abstractSnapshot = trialData?.abstract_snapshot || null;

  // Extraer cifras para resaltar en el abstract
  const highlightTargets: string[] = [];
  if (trialData) {
    if (trialData.hr !== null && trialData.hr !== undefined) {
      highlightTargets.push(String(trialData.hr));
      if (String(trialData.hr).endsWith('.0')) {
        highlightTargets.push(String(trialData.hr).slice(0, -2));
      } else if (String(trialData.hr).includes('.') && String(trialData.hr).split('.')[1].length === 1) {
        highlightTargets.push(String(trialData.hr) + '0');
      }
    }
    if (trialData.ci_low !== null && trialData.ci_low !== undefined) {
      highlightTargets.push(String(trialData.ci_low));
      if (String(trialData.ci_low).endsWith('.0')) {
        highlightTargets.push(String(trialData.ci_low).slice(0, -2));
      } else if (String(trialData.ci_low).includes('.') && String(trialData.ci_low).split('.')[1].length === 1) {
        highlightTargets.push(String(trialData.ci_low) + '0');
      }
    }
    if (trialData.ci_high !== null && trialData.ci_high !== undefined) {
      highlightTargets.push(String(trialData.ci_high));
      if (String(trialData.ci_high).endsWith('.0')) {
        highlightTargets.push(String(trialData.ci_high).slice(0, -2));
      } else if (String(trialData.ci_high).includes('.') && String(trialData.ci_high).split('.')[1].length === 1) {
        highlightTargets.push(String(trialData.ci_high) + '0');
      }
    }
    if (trialData.p_value) {
      const pNums = trialData.p_value.match(/\d+(?:\.\d+)?/g);
      if (pNums) pNums.forEach((n) => highlightTargets.push(n));
    }
    if (trialData.n) {
      highlightTargets.push(String(trialData.n));
    }
  }

  return (
    <div className={styles.container}>
      {/* 1. Abstract de PubMed con Cifras Resaltadas (solo ensayos) */}
      {abstractSnapshot && (
        <div className={styles.sectionCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h4 className={styles.sectionTitle} style={{ margin: 0 }}>
              Abstract Oficial de PubMed (Snapshot)
            </h4>
            <span style={{ fontSize: '11px', color: '#64748b' }}>
              PMID: {trialData?.pmid || 'PubMed'}
            </span>
          </div>

          <div style={{ fontSize: '12px', color: '#475569', marginBottom: '8px', padding: '6px 8px', backgroundColor: '#f1f5f9', borderRadius: '2px' }}>
            <span style={{ fontWeight: 600, color: '#0f172a' }}>Cifras detectadas en verificación: </span>
            {highlightTargets.length > 0 ? highlightTargets.join(', ') : 'Sin cifras extraídas'}
          </div>

          <div
            style={{
              maxHeight: '320px',
              overflowY: 'auto',
              padding: '12px',
              backgroundColor: '#fafafa',
              border: '1px solid #e2e8f0',
              borderRadius: '2px',
              fontSize: '13px',
              lineHeight: '1.6',
              color: '#1e293b'
            }}
          >
            {highlightNumbersInAbstract(abstractSnapshot, highlightTargets)}
          </div>
        </div>
      )}

      {/* 2. Ensayos citados (solo para preguntas/casos clínicos; NUNCA para ensayos: reviso a ciegas) */}
      {!isTrial && pieceData && 'trials' in pieceData && pieceData.trials && pieceData.trials.length > 0 && (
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

      {/* 3. Verificaciones Bloqueantes */}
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
                    <span style={{ color: c.passed ? '#047857' : '#b91c1c', fontWeight: 600 }}>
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

      {/* 4. Advertencias */}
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
                    <span style={{ color: c.passed ? '#047857' : '#b45309', fontWeight: 600 }}>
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

      {/* 5. Datos del Job de IA */}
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

      {/* 6. Historial de Eventos de Revisión */}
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
