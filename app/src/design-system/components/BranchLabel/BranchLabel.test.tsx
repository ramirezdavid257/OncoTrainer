import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BranchLabel from './BranchLabel';

describe('BranchLabel', () => {
  it('renders yes tone', () => {
    render(<BranchLabel tone="yes">SÍ · Residual invasivo</BranchLabel>);
    expect(screen.getByText('SÍ · Residual invasivo')).toBeInTheDocument();
  });

  it('renders no tone', () => {
    render(<BranchLabel tone="no">NO · pCR alcanzada</BranchLabel>);
    expect(screen.getByText('NO · pCR alcanzada')).toBeInTheDocument();
  });
});
