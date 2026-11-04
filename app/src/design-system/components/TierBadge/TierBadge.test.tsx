import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TierBadge from './TierBadge';

describe('TierBadge', () => {
  it('renders default Tier 1 label (Acceso completo)', () => {
    render(<TierBadge tier={1} />);
    expect(screen.getByText('Acceso completo')).toBeInTheDocument();
  });

  it('renders default Tier 2 label (Recursos limitados con pago parcial)', () => {
    render(<TierBadge tier={2} />);
    expect(screen.getByText('Recursos limitados con pago parcial')).toBeInTheDocument();
  });

  it('renders default Tier 3 label (Recursos limitados)', () => {
    render(<TierBadge tier={3} />);
    expect(screen.getByText('Recursos limitados')).toBeInTheDocument();
  });

  it('renders custom children', () => {
    render(<TierBadge tier={1}>Contexto Personalizado</TierBadge>);
    expect(screen.getByText('Contexto Personalizado')).toBeInTheDocument();
  });
});
