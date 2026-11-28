import React from 'react';
import styles from './ProgressBar.module.css';

export interface ProgressMark {
  label: string;
  current?: boolean;
}

export interface ProgressBarProps {
  label?: string;
  value: number;
  marks?: ProgressMark[];
  variant?: 'default' | 'hero';
  className?: string;
}

export function ProgressBar({
  label,
  value,
  marks = [],
  variant = 'default',
  className = ''
}: ProgressBarProps): React.ReactElement {
  const clampedValue = Math.max(0, Math.min(100, value || 0));
  const classes = [
    styles.prog,
    variant === 'hero' ? styles.hero : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      <div className={styles.top}>
        {label ? <span className={styles.progLabel}>{label}</span> : null}
        <span className={`${styles.pct} ot-tnum`}>{clampedValue}% completado</span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || 'Progreso'}
      >
        <div className={styles.fill} style={{ width: `${clampedValue}%` }} />
      </div>
      {marks.length > 0 ? (
        <div className={styles.marks}>
          {marks.map((m, i) => (
            <span key={i} className={m.current ? styles.on : undefined}>
              {m.label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default ProgressBar;
