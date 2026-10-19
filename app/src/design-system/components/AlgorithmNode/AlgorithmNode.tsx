import React from 'react';
import styles from './AlgorithmNode.module.css';

export interface AlgorithmNodeProps {
  kind?: 'start' | 'decision' | 'outcome';
  kicker?: string;
  title: string;
  sub?: string;
  reference?: string;
  isNew?: boolean;
  newLabel?: string;
  className?: string;
}

export function AlgorithmNode({
  kind = 'outcome',
  kicker,
  title,
  sub,
  reference,
  isNew = false,
  newLabel = 'Nuevo',
  className = ''
}: AlgorithmNodeProps): React.ReactElement {
  if (kind === 'decision') {
    const wrapClasses = [styles.diamondWrap, className].filter(Boolean).join(' ');
    return (
      <div className={wrapClasses}>
        <div className={styles.diamond}>
          <div className={styles.diamondIn}>
            {kicker ? (
              <span className={styles.nodeKicker} style={{ fontSize: '9px' }}>
                {kicker}
              </span>
            ) : null}
            <span className={styles.nodeTitle}>{title}</span>
            {sub ? (
              <span
                className={styles.nodeKicker}
                style={{
                  fontSize: '9px',
                  textTransform: 'none',
                  color: 'var(--ink-secondary)',
                  marginTop: '2px'
                }}
              >
                {sub}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  const kindClass = kind === 'start' ? styles.nodeStart : styles.nodeOutcome;
  const classes = [
    styles.node,
    kindClass,
    isNew ? styles.nodeNew : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {isNew ? <span className={styles.nodeFlag}>{newLabel}</span> : null}
      {kicker ? <span className={styles.nodeKicker}>{kicker}</span> : null}
      <div className={styles.nodeTitle}>{title}</div>
      {sub ? <div className={styles.nodeSub}>{sub}</div> : null}
      {reference ? <div className={styles.nodeRef}>{reference}</div> : null}
    </div>
  );
}

export default AlgorithmNode;
