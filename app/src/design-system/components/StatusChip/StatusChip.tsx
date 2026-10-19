import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './StatusChip.module.css';

export interface StatusChipProps {
  status?: 'aprobado' | 'revision' | 'disputa';
  children?: React.ReactNode;
  className?: string;
}

const STATUS_CONFIG = {
  aprobado: { icon: 'check', label: 'Aprobado', iconClass: styles.icoAprobado },
  revision: { icon: 'clock', label: 'En revisión', iconClass: styles.icoRevision },
  disputa: { icon: 'alert', label: 'En disputa', iconClass: styles.icoDisputa }
};

export function StatusChip({
  status = 'aprobado',
  children,
  className = ''
}: StatusChipProps): React.ReactElement {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.aprobado;
  const classes = [styles.status, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      <span className={cfg.iconClass}>
        <Icon name={cfg.icon} strokeWidth={2} />
      </span>
      {children || cfg.label}
    </span>
  );
}

export default StatusChip;
