import React from 'react';
import { TabBar } from '../../components/TabBar/TabBar';
import { OncoLogo } from '../../components/OncoLogo/OncoLogo';
import { Icon } from '../../icons/Icon';
import { useTheme } from '../../../lib/theme/ThemeContext';
import { useSound } from '../../../lib/sound/SoundContext';
import styles from './AppShell.module.css';

export interface AppShellProps {
  header?: React.ReactNode;
  children: React.ReactNode;
  activeTab?: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil';
  onTabChange?: (key: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil') => void;
  bottomAction?: React.ReactNode;
  hideTabBar?: boolean;
  className?: string;
  maxWidth?: 'mobile' | 'wide' | 'full';
  roleTag?: string;
}

export function AppShell({
  header,
  children,
  activeTab = 'inicio',
  onTabChange,
  bottomAction,
  hideTabBar = false,
  className = '',
  maxWidth = 'mobile',
  roleTag = 'RESIDENCIA'
}: AppShellProps): React.ReactElement {
  const { isDark, setTheme } = useTheme();
  const { soundEnabled, toggleSound } = useSound();

  const handleThemeToggle = () => {
    setTheme(isDark ? 'claro' : 'oscuro');
  };

  return (
    <div className={`${styles.shell} ${className}`}>
      {!hideTabBar ? (
        <aside className={styles.sidebar} aria-label="Navegación principal lateral">
          <div className={styles.sidebarHeader}>
            <div className={styles.brandRow}>
              <OncoLogo variant="wordmark" height={20} />
              <span className={styles.brandTag}>{roleTag}</span>
            </div>
            <p className={styles.brandSubtitle}>Oncología Médica Basada en Evidencia</p>
          </div>

          <div className={styles.tabBarInner}>
            <TabBar active={activeTab} onChange={onTabChange} />
          </div>

          <div className={styles.sidebarFooter}>
            <button
              type="button"
              className={styles.quickToolBtn}
              onClick={handleThemeToggle}
              title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
              aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            >
              <Icon name={isDark ? 'sun' : 'moon'} size="sm" />
              <span>{isDark ? 'Tema Claro' : 'Tema Oscuro'}</span>
            </button>

            <button
              type="button"
              className={styles.quickToolBtn}
              onClick={toggleSound}
              title={soundEnabled ? 'Silenciar sonidos de feedback' : 'Activar sonidos de feedback'}
              aria-label={soundEnabled ? 'Silenciar sonidos de feedback' : 'Activar sonidos de feedback'}
            >
              <Icon name={soundEnabled ? 'volume' : 'volumeMute'} size="sm" />
              <span>{soundEnabled ? 'Sonidos Activos' : 'Silenciado'}</span>
            </button>
          </div>
        </aside>
      ) : null}

      <div className={styles.contentWrap}>
        {!hideTabBar ? (
          <div className={styles.mobileTopBar}>
            <div className={styles.mobileBrandGroup}>
              <OncoLogo variant="wordmark" height={20} />
              <span className={styles.brandTag}>{roleTag}</span>
            </div>
            <div className={styles.mobileQuickActions}>
              <button
                type="button"
                className={styles.mobileIconBtn}
                onClick={handleThemeToggle}
                title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
                aria-label={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
              >
                <Icon name={isDark ? 'sun' : 'moon'} size="sm" />
              </button>
              <button
                type="button"
                className={styles.mobileIconBtn}
                onClick={toggleSound}
                title={soundEnabled ? 'Silenciar sonidos de feedback' : 'Activar sonidos de feedback'}
                aria-label={soundEnabled ? 'Silenciar sonidos de feedback' : 'Activar sonidos de feedback'}
              >
                <Icon name={soundEnabled ? 'volume' : 'volumeMute'} size="sm" />
              </button>
            </div>
          </div>
        ) : null}

        <div
          className={`${styles.container} ${
            maxWidth === 'wide'
              ? styles.containerWide
              : maxWidth === 'full'
              ? styles.containerFull
              : ''
          }`}
        >
          {header ? <header>{header}</header> : null}
          <main
            className={`${styles.main} ${bottomAction ? styles.hasBottomAction : ''}`}
          >
            {children}
            {!hideTabBar ? (
              <div className={styles.audioFooter}>
                <button
                  type="button"
                  className={styles.audioFooterBtn}
                  onClick={toggleSound}
                  data-testid="global-mute-btn"
                  aria-pressed={!soundEnabled}
                >
                  <Icon name={soundEnabled ? 'volume' : 'volumeMute'} size="sm" />
                  <span>{soundEnabled ? 'Sonido activo · Silenciar' : 'Sonido silenciado · Activar'}</span>
                </button>
              </div>
            ) : null}
          </main>
          {bottomAction ? (
            <aside className={styles.bottomAction}>
              <div className={styles.bottomActionInner}>{bottomAction}</div>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default AppShell;
