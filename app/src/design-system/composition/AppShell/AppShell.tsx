import React from 'react';
import { TabBar } from '../../components/TabBar/TabBar';
import styles from './AppShell.module.css';

export interface AppShellProps {
  header?: React.ReactNode;
  children: React.ReactNode;
  activeTab?: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil';
  onTabChange?: (key: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil') => void;
  bottomAction?: React.ReactNode;
  hideTabBar?: boolean;
  className?: string;
  maxWidth?: 'mobile' | 'wide';
}

export function AppShell({
  header,
  children,
  activeTab = 'inicio',
  onTabChange,
  bottomAction,
  hideTabBar = false,
  className = '',
  maxWidth = 'mobile'
}: AppShellProps): React.ReactElement {
  return (
    <div className={`${styles.shell} ${className}`}>
      <div className={`${styles.container} ${maxWidth === 'wide' ? styles.containerWide : ''}`}>
        {header ? <header>{header}</header> : null}
        <main
          className={`${styles.main} ${bottomAction ? styles.hasBottomAction : ''}`}
        >
          {children}
        </main>
        {bottomAction ? (
          <aside className={styles.bottomAction}>
            <div className={styles.bottomActionInner}>{bottomAction}</div>
          </aside>
        ) : null}
        {!hideTabBar ? (
          <div className={styles.tabBarWrap}>
            <div className={styles.tabBarInner}>
              <TabBar active={activeTab} onChange={onTabChange} />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default AppShell;
