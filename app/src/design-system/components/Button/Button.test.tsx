import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('renders primary button with children', () => {
    render(<Button>Confirmar</Button>);
    const btn = screen.getByRole('button', { name: /Confirmar/i });
    expect(btn).toBeInTheDocument();
  });

  it('handles click when enabled', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Acción</Button>);
    fireEvent.click(screen.getByRole('button', { name: /Acción/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not trigger click when disabled', () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Deshabilitado</Button>);
    const btn = screen.getByRole('button', { name: /Deshabilitado/i });
    expect(btn).toBeDisabled();
    fireEvent.click(btn);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('renders with icon', () => {
    const { container } = render(<Button icon="check">Con Ícono</Button>);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
