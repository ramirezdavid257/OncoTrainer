import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import FlashcardDeckSelector from './FlashcardDeckSelector';
import type { ScenarioDeck } from '../services/flashcardService';

const mockDecks: ScenarioDeck[] = [
  {
    scenarioId: 'scen-101',
    scenarioName: 'HER2+ temprano: neoadyuvancia y adyuvancia',
    scenarioSlug: 'her2-temprano',
    totalCards: 12,
    dueCards: 5
  },
  {
    scenarioId: 'scen-102',
    scenarioName: 'RH+/HER2− temprano',
    scenarioSlug: 'rh-adyuvante',
    totalCards: 10,
    dueCards: 0
  }
];

describe('F6.2 FlashcardDeckSelector - Mazos por Escenario', () => {
  it('renderiza el resumen de SM-2 con pendientes, totales y XP por tarjeta', () => {
    const handleSelect = vi.fn();

    render(
      <FlashcardDeckSelector
        decks={mockDecks}
        totalDue={5}
        totalCards={22}
        onSelectDeck={handleSelect}
      />
    );

    expect(screen.getByText('Repaso Espaciado (SM-2)')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
    expect(screen.getByText('Pendientes hoy')).toBeInTheDocument();
    expect(screen.getByText('22')).toBeInTheDocument();
    expect(screen.getByText('Tarjetas totales')).toBeInTheDocument();
    expect(screen.getByText('+2 XP')).toBeInTheDocument();
  });

  it('permite iniciar el repaso de todas las pendientes o por mazo individual', () => {
    const handleSelect = vi.fn();

    render(
      <FlashcardDeckSelector
        decks={mockDecks}
        totalDue={5}
        totalCards={22}
        onSelectDeck={handleSelect}
      />
    );

    // Botón general de pendientes
    const btnAll = screen.getByRole('button', { name: /Repasar todas las pendientes \(5\)/i });
    fireEvent.click(btnAll);
    expect(handleSelect).toHaveBeenCalledWith('all', true);

    // Botón específico del primer mazo
    const btnDeck1 = screen.getByRole('button', { name: /Repasar pendientes \(5\)/i });
    fireEvent.click(btnDeck1);
    expect(handleSelect).toHaveBeenCalledWith('scen-101', true);
  });
});
