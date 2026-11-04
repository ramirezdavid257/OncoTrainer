import React from 'react';
import { Button } from '../../../design-system';
import type { ScenarioDeck } from '../services/flashcardService';
import styles from './FlashcardDeckSelector.module.css';

export interface FlashcardDeckSelectorProps {
  decks: ScenarioDeck[];
  totalDue: number;
  totalCards: number;
  onSelectDeck: (scenarioId: string | 'all', onlyDue: boolean) => void;
  isLoading?: boolean;
}

export default function FlashcardDeckSelector({
  decks,
  totalDue,
  totalCards,
  onSelectDeck,
  isLoading = false
}: FlashcardDeckSelectorProps): React.ReactElement {
  return (
    <div className={styles.container}>
      <section className={styles.overviewCard}>
        <div className={styles.overviewHeader}>
          <h2 className={styles.overviewTitle}>Repaso Espaciado (SM-2)</h2>
        </div>
        <p className={styles.overviewSubtitle}>
          Fijación activa de perlas terapéuticas, toxicidades y criterios de ensayos clínicos. El algoritmo programa automáticamente el próximo repaso según tu dificultad de recuerdo.
        </p>

        <div className={styles.statsRow}>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{totalDue}</span>
            <span className={styles.statLabel}>Pendientes hoy</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>{totalCards}</span>
            <span className={styles.statLabel}>Tarjetas totales</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statValue}>+2 XP</span>
            <span className={styles.statLabel}>Por tarjeta</span>
          </div>
        </div>

        {totalDue > 0 ? (
          <Button
            variant="primary"
            onClick={() => onSelectDeck('all', true)}
            disabled={isLoading}
          >
            Repasar todas las pendientes ({totalDue})
          </Button>
        ) : (
          <Button
            variant="secondary"
            onClick={() => onSelectDeck('all', false)}
            disabled={isLoading || totalCards === 0}
          >
            Repaso libre de todas ({totalCards})
          </Button>
        )}
      </section>

      <div>
        <h3 className={styles.sectionHeading}>Mazos por Escenario Clínico</h3>
        <ul className={styles.deckList}>
          {decks.map((deck) => {
            const hasDue = deck.dueCards > 0;
            return (
              <li key={deck.scenarioId} className={styles.deckCard}>
                <div className={styles.deckTop}>
                  <h4 className={styles.deckName}>{deck.scenarioName}</h4>
                  <span
                    className={`${styles.dueBadge} ${
                      hasDue ? styles.dueBadgeAlert : styles.dueBadgeDone
                    }`}
                  >
                    {hasDue ? `${deck.dueCards} pendientes` : 'Al día'}
                  </span>
                </div>

                <div className={styles.deckMeta}>
                  <span className={styles.cardCounts}>
                    Total en mazo: <strong className={styles.countNumber}>{deck.totalCards}</strong>
                  </span>
                </div>

                <div className={styles.deckActions}>
                  {hasDue ? (
                    <Button
                      variant="primary"
                      onClick={() => onSelectDeck(deck.scenarioId, true)}
                      disabled={isLoading}
                    >
                      Repasar pendientes ({deck.dueCards})
                    </Button>
                  ) : null}

                  <Button
                    variant={hasDue ? 'secondary' : 'primary'}
                    onClick={() => onSelectDeck(deck.scenarioId, false)}
                    disabled={isLoading || deck.totalCards === 0}
                  >
                    {hasDue ? 'Repasar todo' : 'Estudiar mazo'}
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
