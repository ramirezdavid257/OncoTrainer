import React from 'react';
import styles from './XpPill.module.css';

export interface XpPillProps {
  points: string | number;
  className?: string;
}

export function XpPill({
  points,
  className = ''
}: XpPillProps): React.ReactElement {
  const classes = [styles.pill, styles.xp, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <span className={styles.xpTag}>XP</span>
      <span className={styles.text}>{points} pts</span>
    </span>
  );
}

export default XpPill;
