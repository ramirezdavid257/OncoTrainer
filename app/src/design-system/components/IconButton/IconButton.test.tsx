import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import IconButton from './IconButton';

describe('IconButton', () => {
  it('renders icon button with aria-label when no children', () => {
    render(<IconButton icon="bookmark" label="Guardar caso" />);
    const btn = screen.getByRole('button', { name: /Guardar caso/i });
    expect(btn).toBeInTheDocument();
  });

  it('renders with children and fires click', () => {
    const handleClick = vi.fn();
    render(
      <IconButton icon="share" label="Compartir" onClick={handleClick}>
        Compartir
      </IconButton>
    );
    const btn = screen.getByRole('button', { name: /Compartir/i });
    fireEvent.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
