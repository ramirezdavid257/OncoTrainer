import React from 'react';
import styles from './AnswerOption.module.css';

export interface AnswerOptionProps {
  letter: string;
  state?: 'default' | 'selected' | 'correct' | 'incorrect';
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

const OPTION_TAGS: Record<'selected' | 'correct' | 'incorrect', string> = {
  selected: 'Seleccionada',
  correct: 'Correcta',
  incorrect: 'Incorrecta'
};

export function AnswerOption({
  letter,
  state = 'default',
  onClick,
  children,
  className = ''
}: AnswerOptionProps): React.ReactElement {
  const interactive = state === 'default' || state === 'selected';
  const stateClass = state !== 'default' ? styles[state] : '';
  const classes = [styles.opt, stateClass, className].filter(Boolean).join(' ');
  const tagText = state !== 'default' ? OPTION_TAGS[state] : null;

  if (interactive) {
    return (
      <button
        type="button"
        className={classes}
        aria-pressed={state === 'selected'}
        onClick={onClick}
      >
        <span className={styles.optLetter}>{letter}</span>
        <span className={styles.optText}>{children}</span>
        {tagText ? <span className={styles.optTag}>{tagText}</span> : null}
      </button>
    );
  }

  return (
    <div className={classes} role="region" aria-label={`Opción ${letter} ${tagText}`}>
      <span className={styles.optLetter}>{letter}</span>
      <span className={styles.optText}>{children}</span>
      {tagText ? <span className={styles.optTag}>{tagText}</span> : null}
    </div>
  );
}

export default AnswerOption;
