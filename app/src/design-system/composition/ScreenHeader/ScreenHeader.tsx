import React from 'react';
import { Icon } from '../../icons/Icon';
import { useTheme } from '../../../lib/theme/ThemeContext';
import { useSound } from '../../../lib/sound/SoundContext';
import styles from './ScreenHeader.module.css';

export interface ScreenHeaderProps {
  title: string;
  kicker?: string;
  onBack?: () => void;
  actions?: React.ReactNode;
  showQuickControls?: boolean;
  className?: string;
}

export function ScreenHeader({
  title,
  kicker,
  onBack,
  actions,
  showQuickControls = true,
  className = ''
}: ScreenHeaderProps): React.ReactElement {
  const classes = [styles.header, className].filter(Boolean).join(' ');
  const { isDark, setTheme } = useTheme();
  const { soundEnabled, toggleSound } = useSound();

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
      <div className={styles.actions}>
        {actions}
        {showQuickControls ? (
          <div className={styles.quickControls}>
            <button
              type="button"
              className={styles.controlBtn}
              onClick={() => setTheme(isDark ? 'claro' : 'oscuro')}
              aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
              title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            >
              <Icon name={isDark ? 'sun' : 'moon'} size="sm" />
            </button>
            <button
              type="button"
              className={`${styles.controlBtn} ${!soundEnabled ? styles.controlMuted : ''}`}
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
              title={soundEnabled ? 'Silenciar sonidos' : 'Activar sonidos'}
            >
              <Icon name={soundEnabled ? 'volume' : 'volumeMute'} size="sm" />
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export default ScreenHeader;
