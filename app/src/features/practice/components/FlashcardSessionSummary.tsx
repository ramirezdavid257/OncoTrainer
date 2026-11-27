import React, { useEffect, useRef } from 'react';
import { Button } from '../../../design-system';
import { useSound } from '../../../lib/sound/SoundContext';
import type { FlashcardSessionResult } from './FlashcardRunner';
import styles from './FlashcardSessionSummary.module.css';

export interface FlashcardSessionSummaryProps {
  result: FlashcardSessionResult;
  deckTitle: string;
  onReviewAnother: () => void;
  onReturnToPractice: () => void;
}

export default function FlashcardSessionSummary({
  result,
  deckTitle,
  onReviewAnother,
  onReturnToPractice
}: FlashcardSessionSummaryProps): React.ReactElement {
  const { playSessionComplete } = useSound();
  const playedRef = useRef(false);

  useEffect(() => {
    if (!playedRef.current && result.totalReviewed > 0) {
      playedRef.current = true;
      playSessionComplete();
    }
  }, [result.totalReviewed, playSessionComplete]);

  return (
    <div className={styles.container}>
      <div className={styles.summaryCard}>
        <h2 className={styles.title}>Sesión de Repaso Completada</h2>
        <p className={styles.subtitle}>
          Mazo: <strong>{deckTitle}</strong>. Las tarjetas evaluadas se han reprogramado según el algoritmo SM-2.
        </p>

        <div className={styles.kpiRow}>
          <div className={styles.kpiItem}>
            <span className={styles.kpiValue}>{result.totalReviewed}</span>
            <span className={styles.kpiLabel}>Tarjetas repasadas</span>
          </div>
          <div className={styles.kpiItem}>
            <span className={styles.kpiValue}>+{result.xpEarned} XP</span>
            <span className={styles.kpiLabel}>Experiencia ganada</span>
          </div>
        </div>

        <div className={styles.ratingsBreakdown}>
          <h3 className={styles.ratingsTitle}>Desglose de recuerdo</h3>
          <div className={styles.ratingsGrid}>
            <div className={styles.ratingBox}>
              <span className={styles.ratingName}>Otra vez</span>
              <span className={styles.ratingCount}>{result.ratingsBreakdown.again}</span>
            </div>
            <div className={styles.ratingBox}>
              <span className={styles.ratingName}>Difícil</span>
              <span className={styles.ratingCount}>{result.ratingsBreakdown.hard}</span>
            </div>
            <div className={styles.ratingBox}>
              <span className={styles.ratingName}>Bien</span>
              <span className={styles.ratingCount}>{result.ratingsBreakdown.good}</span>
            </div>
            <div className={styles.ratingBox}>
              <span className={styles.ratingName}>Fácil</span>
              <span className={styles.ratingCount}>{result.ratingsBreakdown.easy}</span>
            </div>
          </div>
        </div>

        <div className={styles.actions}>
          <Button variant="primary" onClick={onReviewAnother}>
            Repasar otro mazo
          </Button>
          <Button variant="secondary" onClick={onReturnToPractice}>
            Volver a Practicar
          </Button>
        </div>
      </div>
    </div>
  );
}
