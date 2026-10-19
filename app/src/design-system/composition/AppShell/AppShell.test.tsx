import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AppShell from './AppShell';

describe('AppShell', () => {
  it('renders content and TabBar', () => {
    render(
      <AppShell activeTab="inicio">
        <div>Contenido Principal</div>
      </AppShell>
    );
    expect(screen.getByText('Contenido Principal')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
  });

  it('renders with header and bottom action button', () => {
    render(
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
