import React from 'react';
import styles from './DrugChip.module.css';

export interface DrugChipProps {
  name: string;
  family?: string;
  emphasis?: boolean;
  onClick?: () => void;
  className?: string;
}

export function DrugChip({
  name,
  family,
  emphasis = false,
  onClick,
  className = ''
}: DrugChipProps): React.ReactElement {
  const classes = [styles.drug, className].filter(Boolean).join(' ');
  const famClass = [styles.fam, emphasis ? styles.famBrand : styles.famNeutral]
    .filter(Boolean)
    .join(' ');

  return (
    <button type="button" className={classes} onClick={onClick}>
      <span className={styles.name}>{name}</span>
      {family ? <span className={famClass}>{family}</span> : null}
    </button>
  );
}

export default DrugChip;
