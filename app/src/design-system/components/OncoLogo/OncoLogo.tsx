import React from 'react';
import styles from './OncoLogo.module.css';

export interface OncoLogoProps {
  variant?: 'wordmark' | 'mark';
  height?: number;
  className?: string;
}

/**
 * Isotipo y logotipo vectorial oficial de OncoTrainer:
 * anillo roto en cuadrante inferior izquierdo con punto central clínico teal
 * y tipografía geométrica en trazo uniforme.
 */
export function OncoLogo({
  variant = 'wordmark',
  height = 24,
  className = '',
}: OncoLogoProps): React.ReactElement {
  const classes = [styles.logo, className].filter(Boolean).join(' ');

  if (variant === 'mark') {
    return (
      <span className={classes} style={{ height }}>
        <svg
          className={styles.svg}
          viewBox="0 0 36 36"
          width={height}
          height={height}
          role="img"
          aria-hidden="true"
          fill="none"
        >
          <path
            d="M 7.13 25.17 A 12.2 12.2 0 1 1 10.18 28.11"
            className={styles.strokeMain}
            strokeWidth="2.8"
            strokeLinecap="butt"
          />
          <circle cx="17" cy="18" r="3.8" className={styles.dotAccent} />
        </svg>
        <span className="sr-only">OncoTrainer</span>
      </span>
    );
  }

  return (
    <span className={classes} style={{ height }}>
      <svg
        className={styles.svg}
        viewBox="0 0 264 36"
        height={height}
        role="img"
        aria-hidden="true"
        fill="none"
      >
        {/* O isotipo (anillo roto en 225° + punto central teal) */}
        <path
          d="M 7.13 25.17 A 12.2 12.2 0 1 1 10.18 28.11"
          className={styles.strokeMain}
          strokeWidth="2.6"
          strokeLinecap="butt"
        />
        <circle cx="17" cy="18" r="3.6" className={styles.dotAccent} />

        {/* N C O T R Λ I N E R */}
        <g
          className={styles.strokeMain}
          strokeWidth="2.35"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        >
          {/* N */}
          <path d="M 38 28 V 9.2 L 51 26.8 V 8" />
          {/* C */}
          <path d="M 77.6 11.2 A 9.6 9.6 0 1 0 77.6 24.8" />
          {/* O */}
          <circle cx="95.2" cy="18" r="9.6" />
          {/* T */}
          <path d="M 111.5 8.6 H 128.5 M 120 8.6 V 28" />
          {/* R */}
          <path d="M 137 28 V 8.6 H 144.4 A 5.1 5.1 0 0 1 144.4 18.8 H 137 M 143.6 18.8 L 150.6 28" />
          {/* A (chevron abierto característico) */}
          <path d="M 159.5 28 L 167.5 9.2 L 175.5 28" />
          {/* I */}
          <path d="M 184.5 8.2 V 28" />
          {/* N */}
          <path d="M 195 28 V 9.2 L 208 26.8 V 8" />
          {/* E */}
          <path d="M 230.5 8.6 H 219 V 27.4 H 230.5 M 219 18 H 228.5" />
          {/* R */}
          <path d="M 239.5 28 V 8.6 H 246.9 A 5.1 5.1 0 0 1 246.9 18.8 H 239.5 M 246.1 18.8 L 253.1 28" />
        </g>
      </svg>
      <span className="sr-only">OncoTrainer</span>
    </span>
  );
}

export default OncoLogo;
