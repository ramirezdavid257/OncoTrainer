import React from 'react';
import { AppShell, ScreenHeader, EmptyState } from '../../design-system';
import { useTabNavigation } from '../navigation/useTabNavigation';
import { t } from '../../i18n';

export default function PracticePage(): React.ReactElement {
  const { handleTabChange } = useTabNavigation();

  return (
    <AppShell activeTab="practicar" onTabChange={handleTabChange}>
      <ScreenHeader
        title={t('tabs.practicar')}
        kicker="Casos Clínicos y Flashcards"
      />

      <div style={{ marginTop: 'var(--space-4)' }}>
        <EmptyState
          icon="clipboard"
          title={t('emptyStates.practicarTitle')}
          body={t('emptyStates.practicarBody')}
        />
      </div>
    </AppShell>
  );
}
