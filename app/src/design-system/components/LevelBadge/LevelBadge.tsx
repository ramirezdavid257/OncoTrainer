import React from 'react';
import styles from './LevelBadge.module.css';

export interface LevelBadgeProps {
  code?: string;
  level: string;
  className?: string;
}

export function LevelBadge({
  code,
  level,
  className = ''
}: LevelBadgeProps): React.ReactElement {
  const classes = [styles.pill, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {code ? <span className={styles.code}>{code}</span> : null}
      {code ? (
        <span className={styles.sep} aria-hidden="true">
          |
        </span>
      ) : null}
      <span>{level}</span>
    </span>
  );
}

export default LevelBadge;
