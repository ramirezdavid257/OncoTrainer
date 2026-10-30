import React, { useState } from 'react';
import styles from './ReviewBadge.module.css';

export interface ReviewBadgeProps {
  publicationMode?: string | null;
  onAppeal?: () => void;
  showAppeal?: boolean;
}

export default function ReviewBadge({
  publicationMode,
  onAppeal,
  showAppeal = true
}: ReviewBadgeProps): React.ReactElement {
  const [showExplanation, setShowExplanation] = useState(false);

  let label = 'Revisada por especialista';
  let badgeClass = styles.specialist;

  if (publicationMode === 'ai_coordinator') {
    label = 'Verificada por coordinador IA';
    badgeClass = styles.coordinator;
  } else if (publicationMode === 'ai_verified') {
    label = 'Verificación algorítmica';
    badgeClass = styles.algorithmic;
  }

  return (
    <div className={styles.container}>
      <span className={`${styles.badge} ${badgeClass}`}>
        <span className={styles.dot} />
        {label}
        {publicationMode === 'ai_coordinator' && (
          <button
            type="button"
            className={styles.infoBtn}
            onClick={() => setShowExplanation(!showExplanation)}
            title="Modelo de revisión clínica por Coordinador IA"
            aria-label="Información del modelo de revisión"
          >
            ?
          </button>
        )}
      </span>

      {showExplanation && (
        <div className={styles.popover}>
          <strong>Modelo de revisión:</strong> Evaluada de forma ciega e independiente conforme
          a la evidencia de ensayos clínicos y guías aprobadas por el Coordinador Clínico IA.
        </div>
      )}

      {showAppeal && onAppeal && (
        <button
          type="button"
          className={styles.appealBtn}
          onClick={onAppeal}
          title="Apelar esta pregunta si detectas un error clínico o discrepancia"
        >
          Apelar
        </button>
      )}
    </div>
  );
}
