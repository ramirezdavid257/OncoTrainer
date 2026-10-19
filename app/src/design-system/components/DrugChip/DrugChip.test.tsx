import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import DrugChip from './DrugChip';

describe('DrugChip', () => {
  it('renders drug name and family', () => {
    render(<DrugChip name="Trastuzumab" family="anti-HER2" />);
    expect(screen.getByText('Trastuzumab')).toBeInTheDocument();
    expect(screen.getByText('anti-HER2')).toBeInTheDocument();
  });

  it('triggers onClick handler', () => {
    const handleClick = vi.fn();
    render(<DrugChip name="Trastuzumab" onClick={handleClick} />);
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
