import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CaseStepper from './CaseStepper';

describe('CaseStepper', () => {
  it('renders all steps with aria-label', () => {
    render(<CaseStepper total={4} current={2} />);
    const group = screen.getByRole('group', { name: 'Caso 2 de 4' });
    expect(group).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });
});
