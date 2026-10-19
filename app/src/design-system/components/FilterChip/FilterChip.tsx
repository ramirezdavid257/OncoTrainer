import React from 'react';
import styles from './FilterChip.module.css';

export interface FilterChipProps {
  selected?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export function FilterChip({
  selected = false,
  onClick,
  children,
  className = ''
}: FilterChipProps): React.ReactElement {
  const classes = [styles.filter, selected ? styles.filterOn : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      aria-pressed={selected}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default FilterChip;
