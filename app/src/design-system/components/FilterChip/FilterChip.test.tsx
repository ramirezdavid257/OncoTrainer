import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FilterChip from './FilterChip';

describe('FilterChip', () => {
  it('renders unselected chip and toggles on click', () => {
    const handleClick = vi.fn();
    render(
      <FilterChip selected={false} onClick={handleClick}>
        Mama
      </FilterChip>
    );
    const chip = screen.getByRole('button', { name: 'Mama' });
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(chip);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders selected chip with aria-pressed true', () => {
    render(<FilterChip selected={true}>Acceso completo</FilterChip>);
    expect(screen.getByRole('button', { name: 'Acceso completo' })).toHaveAttribute('aria-pressed', 'true');
  });
});
