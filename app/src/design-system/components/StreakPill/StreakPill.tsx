import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './StreakPill.module.css';

export interface StreakPillProps {
  days: number;
  className?: string;
}

export function StreakPill({
  days,
  className = ''
}: StreakPillProps): React.ReactElement {
  const classes = [styles.pill, styles.streak, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <Icon name="bolt" strokeWidth={2} />
      <span className={styles.text}>{days} días de racha</span>
    </span>
  );
}

export default StreakPill;
