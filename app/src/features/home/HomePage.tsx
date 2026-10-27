import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { AppShell, EmptyState, LevelBadge, StreakPill, XpPill, TierBadge } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import styles from './HomePage.module.css';

export default function HomePage(): React.ReactElement {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const { handleTabChange } = useTabNavigation();

  const displayName = profile?.display_name || profile?.full_name || 'Colega';
  const hospital = profile?.institution || 'Hospital de Formación';
  const defaultTier = profile?.default_tier || 2;

  return (
    <AppShell activeTab="inicio" onTabChange={handleTabChange}>
      <header className={styles.greetingHeader}>
        <div className={styles.greetingTop}>
          <div>
            <h1 className={styles.greetingTitle}>Hola, {displayName}</h1>
            <p className={styles.institutionSubtitle}>{hospital}</p>
          </div>
          <TierBadge tier={defaultTier as 1 | 2 | 3} />
        </div>

        <div className={styles.statsRow}>
          <LevelBadge code={t('gamification.level')} level="1" />
          <XpPill points={0} />
          <StreakPill days={0} />
        </div>
      </header>

      <section className={styles.contentBody}>
        <EmptyState
          icon="home"
          title={t('emptyStates.inicioTitle')}
          body={t('emptyStates.inicioBody')}
          actionLabel="Explorar Ruta de Aprendizaje"
          onAction={() => navigate('/aprender')}
        />
      </section>
    </AppShell>
  );
}
