import React from 'react';
import { Icon } from '../../icons/Icon';
import styles from './ScreenHeader.module.css';

export interface ScreenHeaderProps {
  title: string;
  kicker?: string;
  onBack?: () => void;
  actions?: React.ReactNode;
  className?: string;
}

export function ScreenHeader({
  title,
  kicker,
  onBack,
  actions,
  className = ''
}: ScreenHeaderProps): React.ReactElement {
  const classes = [styles.header, className].filter(Boolean).join(' ');

  return (
    <header className={classes}>
      <div className={styles.left}>
        {onBack ? (
          <button
            type="button"
            className={styles.backBtn}
            onClick={onBack}
            aria-label="Volver"
          >
            <span style={{ transform: 'rotate(90deg)', display: 'inline-flex' }}>
              <Icon name="chevron" strokeWidth={2} />
            </span>
          </button>
        ) : null}
        <div>
          {kicker ? <span className={styles.kicker}>{kicker}</span> : null}
          <h1 className={styles.title}>{title}</h1>
        </div>
      </div>
      {actions ? <div className={styles.actions}>{actions}</div> : null}
    </header>
  );
}

export default ScreenHeader;
