import React, { useState } from 'react';
import { Flashcard } from '../../../design-system/components/Flashcard/Flashcard';
import { Toast } from '../../../design-system';
import { useSound } from '../../../lib/sound/SoundContext';
import { flashcardService, type FlashcardItem } from '../services/flashcardService';
import styles from './FlashcardRunner.module.css';

export interface FlashcardSessionResult {
  totalReviewed: number;
  xpEarned: number;
  ratingsBreakdown: {
    again: number;
    hard: number;
    good: number;
    easy: number;
  };
}

export interface FlashcardRunnerProps {
  cards: FlashcardItem[];
  deckTitle: string;
  onFinish: (result: FlashcardSessionResult) => void;
  onExit: () => void;
}

export default function FlashcardRunner({
  cards,
  deckTitle,
  onFinish,
  onExit
}: FlashcardRunnerProps): React.ReactElement {
  const [sessionQueue, setSessionQueue] = useState<FlashcardItem[]>(() => [...cards]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [requeuedCount, setRequeuedCount] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { playFlip, playSuccess, playError, playTap, playXp, playSessionComplete } = useSound();

  const [ratings, setRatings] = useState<{
    again: number;
    hard: number;
    good: number;
    easy: number;
  }>({
    again: 0,
    hard: 0,
    good: 0,
    easy: 0
  });

  const currentCard = sessionQueue[currentIndex];
  const totalCards = sessionQueue.length;
  const progressPercent = totalCards > 0 ? Math.round(((currentIndex + 1) / totalCards) * 100) : 0;

  const handleRate = async (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentCard || isSubmitting) return;

    try {
      setIsSubmitting(true);
      if (rating === 'easy') {
        playXp();
      } else if (rating === 'good') {
        playSuccess();
      } else if (rating === 'hard') {
        playTap();
      } else {
        playError();
      }
      await flashcardService.submitFlashcardReview(currentCard.id, rating);

      // Actualizar contadores de calificación
      setRatings((prev) => ({
        ...prev,
        [rating]: prev[rating] + 1
      }));

      // Si el residente califica 'again', reencolar para repasar al final de la sesión
      if (rating === 'again') {
        setSessionQueue((prev) => [...prev, currentCard]);
        setRequeuedCount((prev) => prev + 1);
        setToastMessage('Tarjeta reencolada: la repasarás de nuevo antes de terminar la sesión.');
      } else {
        setToastMessage(null);
      }

      // Avanzar a la siguiente tarjeta o terminar
      if (currentIndex + 1 < sessionQueue.length || (rating === 'again' && currentIndex + 1 < sessionQueue.length + 1)) {
        setCurrentIndex((prev) => prev + 1);
        setIsFlipped(false);
      } else {
        // Sesión finalizada
        const finalRatings = {
          ...ratings,
          [rating]: ratings[rating] + 1
        };
        const totalReviewed = Object.values(finalRatings).reduce((a, b) => a + b, 0);
        playSessionComplete();
        onFinish({
          totalReviewed,
          xpEarned: totalReviewed * 2,
          ratingsBreakdown: finalRatings
        });
      }
    } catch (err: unknown) {
      setToastMessage(`Error al registrar calificación: ${(err as Error).message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!currentCard) {
    return (
      <div className={styles.container}>
        <div className={styles.topBar}>
          <button type="button" className={styles.exitBtn} onClick={onExit}>
            ← Volver a mazos
          </button>
        </div>
        <p style={{ textAlign: 'center', color: 'var(--ink-secondary)', marginTop: 'var(--space-4)' }}>
          No hay tarjetas en esta sesión.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.topBar}>
        <button type="button" className={styles.exitBtn} onClick={onExit}>
          ← Salir del repaso
        </button>
        <span className={styles.deckTitle}>{deckTitle}</span>
      </div>

      <div className={styles.progressContainer}>
        <div className={styles.progressInfo}>
          <span>Progreso de sesión</span>
          <span className={styles.progressCount}>
            {currentIndex + 1} / {totalCards} {requeuedCount > 0 ? `(+${requeuedCount} reencoladas)` : ''}
          </span>
        </div>
        <div className={styles.progressBarBg}>
          <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }} />
        </div>
      </div>

      {toastMessage && (
        <Toast tone="alert" onAction={() => setToastMessage(null)}>
          {toastMessage}
        </Toast>
      )}

      <div className={styles.cardArea}>
        <Flashcard
          side={isFlipped ? 'back' : 'front'}
          category={currentCard.scenario_name || currentCard.deck}
          cardId={currentCard.id.slice(0, 8)}
          question={currentCard.front}
          answer={currentCard.back}
          detail={currentCard.detail || undefined}
          intervals={currentCard.intervals}
          onFlip={() => {
            playFlip();
            setIsFlipped((prev) => !prev);
          }}
          onRate={isFlipped ? handleRate : undefined}
        />
      </div>
    </div>
  );
}
