import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { AppShell, ScreenHeader, EmptyState, StatusChip } from '../../design-system';
import { t } from '../../i18n';
import styles from './AdminReviewPage.module.css';

export default function AdminReviewPage(): React.ReactElement {
  const { profile } = useAuth();
  const navigate = useNavigate();

  const roleText = profile?.role === 'editor' ? 'Editor Principal' : 'Validador Clínico';

  return (
    <AppShell hideTabBar={true}>
      <ScreenHeader
        title={t('admin.title')}
        kicker="Comité Editorial"
        onBack={() => navigate('/perfil')}
      />

      <div className={styles.adminContainer}>
        <div className={styles.roleNotice}>
          <span className={styles.noticeText}>Sesión autorizada para revisión de contenido</span>
          <StatusChip status="aprobado">{roleText}</StatusChip>
        </div>

        <EmptyState
          icon="doc"
          title={t('emptyStates.adminTitle')}
          body={t('emptyStates.adminBody')}
        />
      </div>
    </AppShell>
  );
}
