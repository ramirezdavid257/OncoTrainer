import React from 'react';
import { Icon } from '../../icons/Icon';
import { Button } from '../../components/Button/Button';
import styles from './ErrorState.module.css';

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
  onSecondaryAction?: () => void;
  secondaryActionLabel?: string;
  className?: string;
}

export function ErrorState({
  title = 'Error de carga',
  message = 'Ocurrió un problema al obtener los datos clínicos.',
  onRetry,
  retryLabel = 'Reintentar',
  onSecondaryAction,
  secondaryActionLabel = 'Cerrar sesión',
  className = ''
}: ErrorStateProps): React.ReactElement {
  const classes = [styles.card, className].filter(Boolean).join(' ');

  return (
    <div className={classes} role="alert">
      <div className={styles.iconWrap}>
        <Icon name="alert" size="md" strokeWidth={2.2} />
      </div>
      <h3 className={styles.title}>{title}</h3>
      {message ? <p className={styles.message}>{message}</p> : null}
      {onRetry || onSecondaryAction ? (
        <div className={styles.actions}>
          {onRetry ? (
            <Button variant="primary" onClick={onRetry}>
              {retryLabel}
            </Button>
          ) : null}
          {onSecondaryAction ? (
            <Button variant="secondary" onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default ErrorState;
