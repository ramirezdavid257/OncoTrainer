import React from 'react';
import { AppShell, ScreenHeader, EmptyState } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';

export default function LearnPage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();

  return (
    <AppShell activeTab="aprender" onTabChange={handleTabChange}>
      <ScreenHeader
        title={t('tabs.aprender')}
        kicker="Ruta de Aprendizaje Clínico"
      />

      <div style={{ marginTop: 'var(--space-4)' }}>
        <EmptyState
          icon="book"
          title={t('emptyStates.aprenderTitle')}
          body={t('emptyStates.aprenderBody')}
        />
      </div>
    </AppShell>
  );
}
