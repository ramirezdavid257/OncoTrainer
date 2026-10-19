import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ErrorState from './ErrorState';

describe('ErrorState', () => {
  it('renders title, message and triggers onRetry', () => {
    const handleRetry = vi.fn();
    render(
      <ErrorState
        title="Fallo de conexión"
        message="No se pudo cargar el algoritmo terapéutico."
        retryLabel="Volver a intentar"
        onRetry={handleRetry}
      />
    );
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Fallo de conexión')).toBeInTheDocument();
    expect(screen.getByText('No se pudo cargar el algoritmo terapéutico.')).toBeInTheDocument();
    const btn = screen.getByRole('button', { name: /Volver a intentar/i });
    fireEvent.click(btn);
    expect(handleRetry).toHaveBeenCalledTimes(1);
  });
});
