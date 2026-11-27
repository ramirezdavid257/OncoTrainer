import React from 'react';
import { Icon } from '../../icons/Icon';
import { useSound } from '../../../lib/sound/SoundContext';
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
  const { playTap } = useSound();
  const interactive = state === 'default' || state === 'selected';
  const stateClass = state !== 'default' ? styles[state] : '';
  const classes = [styles.opt, stateClass, className].filter(Boolean).join(' ');
  const tagText = state !== 'default' ? OPTION_TAGS[state] : null;

  const handleOptionClick = () => {
    if (!onClick) return;
    playTap();
    onClick();
  };

  const renderBadgeIcon = () => {
    if (state === 'correct') {
      return <Icon name="check" size="sm" strokeWidth={2.5} className={styles.stateIcon} />;
    }
    if (state === 'incorrect') {
      return <Icon name="x" size="sm" strokeWidth={2.5} className={styles.stateIcon} />;
    }
    return null;
  };

  const renderCircleContent = () => {
    if (state === 'correct') {
      return <Icon name="check" size="sm" strokeWidth={2.5} />;
    }
    if (state === 'incorrect') {
      return <Icon name="x" size="sm" strokeWidth={2.5} />;
    }
    return letter;
  };

  if (interactive) {
    return (
      <button
        type="button"
        className={classes}
        aria-pressed={state === 'selected'}
        onClick={onClick ? handleOptionClick : undefined}
      >
        <span className={styles.optLetter} aria-hidden="true">
          {renderCircleContent()}
        </span>
        <span className={styles.optText}>{children}</span>
        {tagText ? (
          <span className={styles.optTag}>
            {renderBadgeIcon()}
            <span>{tagText}</span>
          </span>
        ) : null}
      </button>
    );
  }

  return (
    <div className={classes} role="region" aria-label={`Opción ${letter} ${tagText}`}>
      <span className={styles.optLetter} aria-hidden="true">
        {renderCircleContent()}
      </span>
      <span className={styles.optText}>{children}</span>
      {tagText ? (
        <span className={styles.optTag}>
          {renderBadgeIcon()}
          <span>{tagText}</span>
        </span>
      ) : null}
    </div>
  );
}

export default AnswerOption;
