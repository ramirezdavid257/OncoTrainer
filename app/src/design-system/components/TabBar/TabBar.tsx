import React from 'react';
import { Icon } from '../../icons/Icon';
import { useSound } from '../../../lib/sound/SoundContext';
import styles from './TabBar.module.css';

export interface TabBarProps {
  active?: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil';
  onChange?: (key: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil') => void;
  className?: string;
}

const TABS: Array<{
  key: 'inicio' | 'aprender' | 'practicar' | 'farmacos' | 'perfil';
  label: string;
  icon: string;
}> = [
  { key: 'inicio', label: 'Inicio', icon: 'home' },
  { key: 'aprender', label: 'Aprender', icon: 'book' },
  { key: 'practicar', label: 'Practicar', icon: 'clipboard' },
  { key: 'farmacos', label: 'Fármacos', icon: 'flask' },
  { key: 'perfil', label: 'Perfil', icon: 'user' }
];

export function TabBar({
  active = 'inicio',
  onChange,
  className = ''
}: TabBarProps): React.ReactElement {
  const { playTap } = useSound();
  const classes = [styles.tabs, className].filter(Boolean).join(' ');

  return (
    <nav className={classes} aria-label="Navegación principal">
      {TABS.map((t) => {
        const on = t.key === active;
        const tabClasses = [styles.tab, on ? styles.tabOn : ''].filter(Boolean).join(' ');
        return (
          <button
            key={t.key}
            type="button"
            className={tabClasses}
            aria-current={on ? 'page' : undefined}
            onClick={
              onChange
                ? () => {
                    playTap();
                    onChange(t.key);
                  }
                : undefined
            }
          >
            <Icon name={t.icon} size="md" strokeWidth={on ? 2 : 1.8} />
            <span className={styles.tabName}>{t.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export default TabBar;
