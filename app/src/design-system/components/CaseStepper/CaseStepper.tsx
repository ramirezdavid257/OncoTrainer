import React from 'react';
import styles from './CaseStepper.module.css';

export interface CaseStepperProps {
  total: number;
  current: number;
  className?: string;
}

export function CaseStepper({
  total = 5,
  current = 1,
  className = ''
}: CaseStepperProps): React.ReactElement {
  const classes = [styles.steps, className].filter(Boolean).join(' ');
  const items: React.ReactNode[] = [];

  for (let i = 1; i <= total; i++) {
    if (i > 1) {
      items.push(
        <div
          key={`bar-${i}`}
          className={`${styles.bar} ${i <= current ? styles.barDone : ''}`}
          aria-hidden="true"
        />
      );
    }
    items.push(
      <div
        key={`step-${i}`}
        className={`${styles.step} ${i <= current ? styles.stepDone : styles.stepTodo}`}
      >
        {i}
      </div>
    );
  }

  return (
    <div
      className={classes}
      role="group"
      aria-label={`Caso ${current} de ${total}`}
    >
      {items}
    </div>
  );
}

export default CaseStepper;
