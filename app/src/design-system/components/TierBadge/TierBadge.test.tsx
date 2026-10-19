import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TierBadge from './TierBadge';

describe('TierBadge', () => {
  it('renders default Tier 1 label', () => {
    render(<TierBadge tier={1} />);
    expect(screen.getByText('Tier 1: Óptimo')).toBeInTheDocument();
  });

  it('renders default Tier 2 label', () => {
    render(<TierBadge tier={2} />);
    expect(screen.getByText('Tier 2: Intermedio')).toBeInTheDocument();
  });

  it('renders default Tier 3 label', () => {
    render(<TierBadge tier={3} />);
    expect(screen.getByText('Tier 3: Restringido')).toBeInTheDocument();
  });

  it('renders custom children', () => {
    render(<TierBadge tier={1}>Tier 1 Personalizado</TierBadge>);
    expect(screen.getByText('Tier 1 Personalizado')).toBeInTheDocument();
  });
});
