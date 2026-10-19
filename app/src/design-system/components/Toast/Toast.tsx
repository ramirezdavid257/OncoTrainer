import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './Toast.module.css';

export interface ToastProps {
  tone?: 'success' | 'alert';
  actionLabel?: string;
  onAction?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export function Toast({
  tone = 'success',
  actionLabel,
  onAction,
  children,
  className = ''
}: ToastProps): React.ReactElement {
  const isAlert = tone === 'alert';
  const toneClass = isAlert ? styles.toastAlert : styles.toastSuccess;
  const classes = [styles.toast, toneClass, className].filter(Boolean).join(' ');

  return (
    <div className={classes} role={isAlert ? 'alert' : 'status'}>
      <span className={styles.toastMsg}>
        <span className={styles.icoWrap}>
          <Icon name={isAlert ? 'alert' : 'check'} strokeWidth={2} />
        </span>
        {children}
      </span>
      {actionLabel ? (
        <button type="button" className={styles.toastAct} onClick={onAction}>
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export default Toast;
