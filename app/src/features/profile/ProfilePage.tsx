import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { AppShell, ScreenHeader, TierBadge, LevelBadge, StreakPill, XpPill, Button, StatusChip } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';
import styles from './ProfilePage.module.css';

export default function ProfilePage(): React.ReactElement {
  const { profile, signOut } = useAuth();
  const navigate = useNavigate();
  const { handleTabChange } = useTabNavigation();

  const isReviewer = profile?.role === 'editor' || profile?.role === 'validator';
  const displayName = profile?.display_name || profile?.full_name || 'Médico OncoTrainer';
  const initials = displayName
    .split(' ')
    .slice(0, 2)
    .map((s) => s[0])
    .join('')
    .toUpperCase();

  const roleLabel =
    profile?.role === 'resident'
      ? `Residente R${profile?.residency_year || 1}`
      : profile?.role === 'specialist'
      ? `Especialista (${profile?.years_experience || 0} años de exp.)`
      : profile?.role === 'validator'
      ? 'Validador Clínico'
      : profile?.role === 'editor'
      ? 'Editor Editorial'
      : 'Administrador';

  const handleSignOut = async () => {
    await signOut();
    navigate('/', { replace: true });
  };

  return (
    <AppShell activeTab="perfil" onTabChange={handleTabChange}>
      <ScreenHeader
        title={t('tabs.perfil')}
        kicker="Identidad Médica"
      />

      <div className={styles.profileWrap}>
        <div className={styles.profileCard}>
          <div className={styles.cardHead}>
            <div className={styles.avatar}>{initials}</div>
            <div className={styles.userMeta}>
              <h2 className={styles.userName}>{displayName}</h2>
              <p className={styles.userRoleText}>{roleLabel}</p>
            </div>
          </div>

          <div className={styles.badgeRow}>
            <TierBadge tier={(profile?.default_tier as 1 | 2 | 3) || 2} />
            <StatusChip status="aprobado">{profile?.specialty || 'Oncología médica'}</StatusChip>
          </div>

          <div className={styles.infoSection}>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>Institución</span>
              <span className={styles.infoValue}>{profile?.institution || 'No especificada'}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoLabel}>País</span>
              <span className={styles.infoValue}>{profile?.country || 'No especificado'}</span>
            </div>
          </div>

          <div className={styles.badgeRow} style={{ marginTop: 'var(--space-2)' }}>
            <LevelBadge code={t('gamification.level')} level="1" />
            <XpPill points={0} />
            <StreakPill days={0} />
          </div>
        </div>

        {isReviewer && (
          <div className={styles.adminBanner}>
            <div className={styles.adminText}>
              <h3 className={styles.adminTitle}>Mesa de Revisión Editorial</h3>
              <p className={styles.adminDesc}>Tienes permisos para validar y aprobar piezas de contenido clínico.</p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/admin')}>
              Ir a /admin
            </Button>
          </div>
        )}

        <div className={styles.logoutSection}>
          <Button variant="secondary" block onClick={handleSignOut}>
            {t('auth.signOut')}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
