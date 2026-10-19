import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Toggle from './Toggle';

describe('Toggle', () => {
  it('renders switch with aria-checked state and toggles', () => {
    const handleChange = vi.fn();
    render(
      <Toggle
        label="Modo Examen"
        hint="Oculta feedback inmediato"
        on={false}
        onChange={handleChange}
      />
    );
    expect(screen.getByText('Modo Examen')).toBeInTheDocument();
    expect(screen.getByText('Oculta feedback inmediato')).toBeInTheDocument();
    const sw = screen.getByRole('switch');
    expect(sw).toHaveAttribute('aria-checked', 'false');
    fireEvent.click(sw);
    expect(handleChange).toHaveBeenCalledWith(true);
  });
});
