import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LevelBadge from './LevelBadge';

describe('LevelBadge', () => {
  it('renders level with code', () => {
    render(<LevelBadge code="R3" level="Autor Destacado" />);
    expect(screen.getByText('R3')).toBeInTheDocument();
    expect(screen.getByText('Autor Destacado')).toBeInTheDocument();
  });
});
