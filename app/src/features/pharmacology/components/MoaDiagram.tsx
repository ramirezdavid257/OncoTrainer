import React from 'react';
import styles from './MoaDiagram.module.css';

export interface MoaDiagramProps {
  template: string | null;
  drugName: string;
  target: string | null;
}

const TEMPLATE_LABELS: Record<string, { step1: string; step2: string; step3: string }> = {
  adc: {
    step1: 'Anticuerpo mAb',
    step2: 'Enlazador + carga',
    step3: 'Apoptosis tumoral',
  },
  immunotherapy: {
    step1: 'Bloqueo checkpoint',
    step2: 'Activación linfocito T',
    step3: 'Lisis celular',
  },
  tki: {
    step1: 'Inhibidor tirosina cinasa',
    step2: 'Bloqueo ATP intracelular',
    step3: 'Detención de vía',
  },
  monoclonal_antibody: {
    step1: 'Anticuerpo monoclonal',
    step2: 'Bloqueo de receptor',
    step3: 'ADCC / bloqueo señal',
  },
  endocrine: {
    step1: 'Eje hormonal',
    step2: 'Inhibición / degradación',
    step3: 'Supresión transcripcional',
  },
  chemotherapy: {
    step1: 'Agente citotóxico',
    step2: 'Daño ADN / microtúbulos',
    step3: 'Detención mitótica',
  },
};

export function MoaDiagram({
  template,
  drugName,
  target,
}: MoaDiagramProps): React.ReactElement {
  const key = (template || '').toLowerCase();
  const labels = TEMPLATE_LABELS[key] || {
    step1: drugName,
    step2: target || 'Diana molecular',
    step3: 'Bloqueo de vía tumoral',
  };

  return (
    <figure className={styles.diagramBox} aria-label={`Esquema de mecanismo de acción de ${drugName}`}>
      <figcaption className={styles.diagramCaption}>
        Esquema farmacodinámico · {target || 'Diana celular'}
      </figcaption>
      <svg
        className={styles.svg}
        viewBox="0 0 360 88"
        role="img"
        aria-hidden="true"
      >
        <rect x="6" y="14" width="102" height="58" rx="4" className={styles.nodeDrug} />
        <text x="57" y="38" textAnchor="middle" className={styles.nodeTitle}>
          Fármaco
        </text>
        <text x="57" y="54" textAnchor="middle" className={styles.nodeSub}>
          {labels.step1.slice(0, 18)}
        </text>

        <line x1="108" y1="43" x2="128" y2="43" className={styles.arrow} />
        <polyline points="123,38 129,43 123,48" className={styles.arrowHead} />

        <rect x="130" y="14" width="102" height="58" rx="4" className={styles.nodeTarget} />
        <text x="181" y="38" textAnchor="middle" className={styles.nodeTitle}>
          Interacción
        </text>
        <text x="181" y="54" textAnchor="middle" className={styles.nodeSub}>
          {labels.step2.slice(0, 18)}
        </text>

        <line x1="232" y1="43" x2="252" y2="43" className={styles.arrow} />
        <polyline points="247,38 253,43 247,48" className={styles.arrowHead} />

        <rect x="254" y="14" width="100" height="58" rx="4" className={styles.nodeEffect} />
        <text x="304" y="38" textAnchor="middle" className={styles.nodeTitle}>
          Efecto
        </text>
        <text x="304" y="54" textAnchor="middle" className={styles.nodeSub}>
          {labels.step3.slice(0, 18)}
        </text>
      </svg>
    </figure>
  );
}
