import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Toast from './Toast';

describe('Toast', () => {
  it('renders success status notification', () => {
    render(<Toast tone="success">Caso clínico guardado correctamente</Toast>);
    const toast = screen.getByRole('status');
    expect(toast).toBeInTheDocument();
    expect(screen.getByText('Caso clínico guardado correctamente')).toBeInTheDocument();
  });

  it('renders alert notification with action button', () => {
    const handleAction = vi.fn();
    render(
      <Toast tone="alert" actionLabel="Deshacer" onAction={handleAction}>
        Atención: toxicidad grado 3 detectada
      </Toast>
    );
    const alert = screen.getByRole('alert');
    expect(alert).toBeInTheDocument();
    const actBtn = screen.getByRole('button', { name: /Deshacer/i });
    fireEvent.click(actBtn);
    expect(handleAction).toHaveBeenCalledTimes(1);
  });
});
