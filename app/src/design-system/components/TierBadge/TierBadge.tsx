import React from 'react';
import styles from './TierBadge.module.css';

export interface TierBadgeProps {
  tier: 1 | 2 | 3;
  children?: React.ReactNode;
  className?: string;
}

const TIER_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Recursos óptimos',
  2: 'Recursos limitados con pago parcial',
  3: 'Recursos limitados'
};

export function TierBadge({
  tier = 1,
  children,
  className = ''
}: TierBadgeProps): React.ReactElement {
  const tierClass = tier === 1 ? styles.tier1 : tier === 2 ? styles.tier2 : styles.tier3;
  const classes = [styles.tier, tierClass, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <span className={styles.dot} aria-hidden="true" />
      {children || TIER_LABELS[tier]}
    </span>
  );
}

export default TierBadge;
