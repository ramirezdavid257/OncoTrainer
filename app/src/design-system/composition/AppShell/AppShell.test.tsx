import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ThemeProvider } from '../../../lib/theme/ThemeContext';
import { SoundProvider } from '../../../lib/sound/SoundContext';
import AppShell from './AppShell';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <ThemeProvider>
      <SoundProvider>{ui}</SoundProvider>
    </ThemeProvider>
  );
}

describe('AppShell', () => {
  it('renders content, TabBar and sidebar tools', () => {
    renderWithProviders(
      <AppShell activeTab="inicio">
        <div>Contenido Principal</div>
      </AppShell>
    );
    expect(screen.getByText('Contenido Principal')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    expect(screen.getAllByText('OncoTrainer').length).toBeGreaterThanOrEqual(1);
  });

  it('renders with header and bottom action button', () => {
    renderWithProviders(
      <AppShell
        header={<div>Cabecera</div>}
        bottomAction={<button>Confirmar Selección</button>}
      >
        <div>Cuerpo</div>
      </AppShell>
    );
    expect(screen.getByText('Cabecera')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Confirmar Selección' })).toBeInTheDocument();
  });
});
