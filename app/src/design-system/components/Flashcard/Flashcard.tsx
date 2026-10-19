import React from 'react';
import styles from './Flashcard.module.css';

export interface FlashcardIntervals {
  again: string;
  hard: string;
  good: string;
  easy: string;
}

export interface FlashcardProps {
  side?: 'front' | 'back';
  category?: string;
  cardId?: string;
  question?: string;
  answer?: string;
  detail?: string;
  intervals?: FlashcardIntervals;
  onFlip?: () => void;
  onRate?: (rating: 'again' | 'hard' | 'good' | 'easy') => void;
  className?: string;
}

const DEFAULT_INTERVALS: FlashcardIntervals = {
  again: '< 10 min',
  hard: '2 días',
  good: '5 días',
  easy: '12 días'
};

const RATINGS: Array<{ key: 'again' | 'hard' | 'good' | 'easy'; label: string; btnClass: string }> = [
  { key: 'again', label: 'Otra vez', btnClass: styles.rateAgain },
  { key: 'hard', label: 'Difícil', btnClass: styles.rateHard },
  { key: 'good', label: 'Bien', btnClass: styles.rateGood },
  { key: 'easy', label: 'Fácil', btnClass: styles.rateEasy }
];

export function Flashcard({
  side = 'front',
  category = '',
  cardId,
  question,
  answer,
  detail,
  intervals = DEFAULT_INTERVALS,
  onFlip,
  onRate,
  className = ''
}: FlashcardProps): React.ReactElement {
  const isBack = side === 'back';

  if (!isBack) {
    const classes = [styles.card, styles.flash, className].filter(Boolean).join(' ');
    return (
      <article className={classes}>
        <div className={styles.head}>
          <span className={styles.kind}>Anverso · {category}</span>
          {cardId ? <span className={styles.id}>Card #{cardId}</span> : null}
        </div>
        <div>
          <span className={styles.label}>Pregunta de recuerdo activo</span>
          <p className={styles.q}>{question}</p>
        </div>
        <button type="button" className={styles.flip} onClick={onFlip}>
          Tocar para voltear tarjeta ↺
        </button>
      </article>
    );
  }

  const classes = [styles.card, styles.flash, styles.flashBack, className].filter(Boolean).join(' ');
  return (
    <article className={classes}>
      <div className={styles.head}>
        <span className={styles.kind}>Reverso · Respuesta</span>
        <span className={styles.sol}>Solución</span>
      </div>
      <div className={styles.ans}>
        <p className={styles.ansMain}>{answer}</p>
        {detail ? <p className={styles.ansDetail}>{detail}</p> : null}
      </div>
      <div>
        <div
          className={styles.label}
          style={{ fontSize: '10px', marginBottom: '6px', color: 'var(--ink-secondary)' }}
        >
          Evaluar dificultad de recuerdo
        </div>
        <div className={styles.rate}>
          {RATINGS.map((r) => (
            <button
              key={r.key}
              type="button"
              className={`${styles.rateBtn} ${r.btnClass}`}
              onClick={onRate ? () => onRate(r.key) : undefined}
            >
              <span className={styles.rateName}>{r.label}</span>
              <span className={`${styles.rateInt} ot-tnum`}>{intervals[r.key]}</span>
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}

export default Flashcard;
