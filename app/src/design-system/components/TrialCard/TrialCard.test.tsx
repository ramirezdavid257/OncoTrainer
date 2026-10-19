import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TrialCard from './TrialCard';

describe('TrialCard', () => {
  it('renders trial name, hr and doi link', () => {
    render(
      <TrialCard
        name="KATHERINE"
        year="2019"
        title="Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer"
        endpoint="Supervivencia Libre de Enfermedad Invasiva (iDFS)"
        hr="0.50"
        ci="0.39–0.64"
        citation="von Minckwitz G, et al. N Engl J Med 2019."
        doi="10.1056/NEJMoa1814017"
      />
    );
    expect(screen.getByText('KATHERINE')).toBeInTheDocument();
    expect(screen.getByText(/0.50/)).toBeInTheDocument();
    const link = screen.getByRole('link', { name: /doi:10.1056/i });
    expect(link).toHaveAttribute('href', 'https://doi.org/10.1056/NEJMoa1814017');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
