import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './FeedbackPanel.module.css';

export interface FeedbackOther {
  letter: string;
  text: string;
}

export interface FeedbackLink {
  label: string;
  href?: string;
}

export interface FeedbackPanelProps {
  correct?: boolean;
  verdict?: string;
  xp?: number;
  guideline?: string;
  rationale?: React.ReactNode;
  others?: FeedbackOther[];
  evidence?: FeedbackLink[];
  onReport?: () => void;
  className?: string;
}

export function FeedbackPanel({
  correct = true,
  verdict,
  xp,
  guideline,
  rationale,
  others = [],
  evidence = [],
  onReport,
  className = ''
}: FeedbackPanelProps): React.ReactElement {
  const toneClass = correct ? styles.fbOk : styles.fbBad;
  const classes = [styles.fb, toneClass, className].filter(Boolean).join(' ');
  const defaultVerdict = correct ? 'Respuesta Correcta' : 'Respuesta Incorrecta';

  return (
    <section className={classes} aria-live="polite">
      <div className={styles.verdict}>
        <span className={styles.title}>
          <Icon name={correct ? 'check' : 'alert'} size="md" strokeWidth={2.2} />
          {verdict || defaultVerdict}
          {xp ? ` (+${xp} XP)` : null}
        </span>
        {guideline ? <span className={styles.guide}>{guideline}</span> : null}
      </div>

      <div className={styles.body}>
        {rationale ? (
          <div>
            <div className={styles.label} style={{ marginBottom: '4px' }}>
              Justificación clínica
            </div>
            <p className={styles.rationale}>{rationale}</p>
          </div>
        ) : null}

        {others.length > 0 ? (
          <div className={styles.sect}>
            <div className={styles.label}>Por qué no las otras opciones</div>
            {others.map((o, i) => (
              <p key={i} className={styles.other}>
                <strong>Opción {o.letter}:</strong> {o.text}
              </p>
            ))}
          </div>
        ) : null}

        {evidence.length > 0 || onReport ? (
          <div className={`${styles.sect} ${styles.ev}`}>
            <div className={styles.evLinks}>
              <span>Evidencia:</span>
              {evidence.map((e, i) => (
                <a
                  key={i}
                  className={styles.link}
                  href={e.href || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {e.label}
                </a>
              ))}
            </div>
            {onReport ? (
              <button type="button" className={styles.report} onClick={onReport}>
                Reportar errata
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default FeedbackPanel;
