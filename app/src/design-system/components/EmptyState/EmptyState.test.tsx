import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EmptyState from './EmptyState';

describe('EmptyState', () => {
  it('renders title, body and action button', () => {
    const handleAction = vi.fn();
    render(
      <EmptyState
        title="Sin casos pendientes"
        body="Has completado todos los casos asignados para este escenario."
        actionLabel="Explorar más"
        onAction={handleAction}
      />
    );
    expect(screen.getByText('Sin casos pendientes')).toBeInTheDocument();
    expect(screen.getByText(/Has completado todos/)).toBeInTheDocument();
    const btn = screen.getByRole('button', { name: /Explorar más/i });
    fireEvent.click(btn);
    expect(handleAction).toHaveBeenCalledTimes(1);
  });
});
