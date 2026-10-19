import React from 'react';
import { Icon } from '../../icons/Icon';
import { Button } from '../Button/Button';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  icon?: string;
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon = 'doc',
  title,
  body,
  actionLabel,
  onAction,
  className = ''
}: EmptyStateProps): React.ReactElement {
  const classes = [styles.card, styles.empty, className].filter(Boolean).join(' ');

  return (
    <div className={classes}>
      <div className={styles.emptyIco}>
        <Icon name={icon} size="md" />
      </div>
      <h3 className={styles.emptyTitle}>{title}</h3>
      {body ? <p className={styles.emptyBody}>{body}</p> : null}
      {actionLabel ? (
        <div className={styles.actionBtn}>
          <Button variant="secondary" onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export default EmptyState;
