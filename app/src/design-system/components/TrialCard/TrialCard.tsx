import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './TrialCard.module.css';

export interface TrialArm {
  label: string;
  value: string;
}

export interface TrialStat {
  label: string;
  value: string;
}

export interface TrialCardProps {
  name: string;
  year?: string;
  title?: string;
  design?: string;
  arms?: TrialArm[];
  endpoint?: string;
  hr?: string;
  ci?: string;
  stats?: TrialStat[];
  citation?: string;
  doi?: string;
  className?: string;
}

export function TrialCard({
  name,
  year,
  title,
  design,
  arms = [],
  endpoint,
  hr,
  ci,
  stats = [],
  citation,
  doi,
  className = ''
}: TrialCardProps): React.ReactElement {
  const classes = [styles.card, styles.trial, className].filter(Boolean).join(' ');

  return (
    <article className={classes}>
      <div className={styles.head}>
        <div className={styles.headTop}>
          <div className={styles.nameRow}>
            <span className={styles.name}>{name}</span>
            {year ? <span className={`${styles.tag} ot-tnum`}>{year}</span> : null}
          </div>
          {design ? <span className={`${styles.designTag} ot-tnum`}>{design}</span> : null}
        </div>
        {title ? <p className={styles.title}>{title}</p> : null}
      </div>

      {arms.length > 0 ? (
        <div className={styles.arms}>
          {arms.map((arm, i) => (
            <div key={i} className={styles.cell}>
              <span className={styles.cellLabel}>{arm.label}</span>
              <span className={styles.cellValue}>{arm.value}</span>
            </div>
          ))}
        </div>
      ) : null}

      <div className={styles.stats}>
        {endpoint ? (
          <div className={styles.stat}>
            <span className={styles.statK} style={{ fontWeight: 500 }}>
              Objetivo primario:
            </span>
            <span className={styles.statV} style={{ fontFamily: 'var(--font-sans)' }}>
              {endpoint}
            </span>
          </div>
        ) : null}

        {hr ? (
          <div className={`${styles.stat} ${styles.statSep}`}>
            <span className={styles.statK}>Hazard Ratio (HR):</span>
            <span className={`${styles.statHr} ot-tnum`}>
              {hr}
              {ci ? (
                <span
                  className={styles.statK}
                  style={{
                    fontSize: '12px',
                    fontWeight: 400,
                    fontFamily: 'var(--font-sans)'
                  }}
                >
                  {' '}
                  (IC 95%: {ci})
                </span>
              ) : null}
            </span>
          </div>
        ) : null}

        {stats.map((s, i) => (
          <div key={i} className={styles.stat}>
            <span className={styles.statK}>{s.label}</span>
            <span className={`${styles.statV} ot-tnum`}>{s.value}</span>
          </div>
        ))}
      </div>

      {citation || doi ? (
        <div className={styles.foot}>
          <span className={styles.cite}>{citation}</span>
          {doi ? (
            <a
              className={styles.link}
              href={`https://doi.org/${doi}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>doi:{doi}</span>
              <Icon name="external" size="sm" strokeWidth={2} />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}

export default TrialCard;
