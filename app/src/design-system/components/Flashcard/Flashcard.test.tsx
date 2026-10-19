import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Flashcard from './Flashcard';

describe('Flashcard', () => {
  it('renders front side and triggers flip', () => {
    const handleFlip = vi.fn();
    render(
      <Flashcard
        side="front"
        category="Farmacología"
        cardId="042"
        question="¿Cuál es la dosis estándar de T-DM1?"
        onFlip={handleFlip}
      />
    );
    expect(screen.getByText(/Anverso · Farmacología/)).toBeInTheDocument();
    expect(screen.getByText('Card #042')).toBeInTheDocument();
    expect(screen.getByText('¿Cuál es la dosis estándar de T-DM1?')).toBeInTheDocument();
    const flipBtn = screen.getByRole('button', { name: /Tocar para voltear tarjeta/i });
    fireEvent.click(flipBtn);
    expect(handleFlip).toHaveBeenCalledTimes(1);
  });

  it('renders back side and triggers SM-2 rating', () => {
    const handleRate = vi.fn();
    render(
      <Flashcard
        side="back"
        answer="3.6 mg/kg IV cada 3 semanas × 14 ciclos"
        detail="Ensayo KATHERINE"
        onRate={handleRate}
      />
    );
    expect(screen.getByText(/Reverso · Respuesta/)).toBeInTheDocument();
    expect(screen.getByText(/3.6 mg\/kg/)).toBeInTheDocument();
    const goodBtn = screen.getByRole('button', { name: /Bien/i });
    fireEvent.click(goodBtn);
    expect(handleRate).toHaveBeenCalledWith('good');
  });
});
