import React from 'react';
import styles from './Toggle.module.css';

export interface ToggleProps {
  on?: boolean;
  label?: string;
  hint?: string;
  onChange?: (on: boolean) => void;
  className?: string;
}

export function Toggle({
  on = false,
  label,
  hint,
  onChange,
  className = ''
}: ToggleProps): React.ReactElement {
  const classes = [styles.field, className].filter(Boolean).join(' ');
  const toggleClasses = [styles.toggle, on ? styles.toggleOn : ''].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      {label ? <span className={styles.fieldLabel}>{label}</span> : null}
      <div className={styles.toggleRow}>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={label}
          className={toggleClasses}
          onClick={onChange ? () => onChange(!on) : undefined}
        >
          <span className={styles.toggleKnob} />
        </button>
        {hint ? <span className={styles.toggleHint}>{hint}</span> : null}
      </div>
    </div>
  );
}

export default Toggle;
