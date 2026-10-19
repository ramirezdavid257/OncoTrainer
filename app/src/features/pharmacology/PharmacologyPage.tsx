import React from 'react';
import { AppShell, ScreenHeader, EmptyState } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';

export default function PharmacologyPage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();

  return (
    <AppShell activeTab="farmacos" onTabChange={handleTabChange}>
      <ScreenHeader
        title="Farmacología"
        kicker="Vademécum Oncológico"
      />

      <div style={{ marginTop: 'var(--space-4)' }}>
        <EmptyState
          icon="flask"
          title={t('emptyStates.farmacosTitle')}
          body={t('emptyStates.farmacosBody')}
        />
      </div>
    </AppShell>
  );
}
