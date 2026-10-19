import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import StatusChip from './StatusChip';

describe('StatusChip', () => {
  it('renders status aprobado by default', () => {
    render(<StatusChip status="aprobado" />);
    expect(screen.getByText('Aprobado')).toBeInTheDocument();
  });

  it('renders status revision', () => {
    render(<StatusChip status="revision" />);
    expect(screen.getByText('En revisión')).toBeInTheDocument();
  });

  it('renders status disputa', () => {
    render(<StatusChip status="disputa" />);
    expect(screen.getByText('En disputa')).toBeInTheDocument();
  });
});
