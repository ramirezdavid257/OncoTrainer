import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import FlashcardRunner from './FlashcardRunner';
import { flashcardService, type FlashcardItem } from '../services/flashcardService';

vi.mock('../services/flashcardService', () => ({
  flashcardService: {
    submitFlashcardReview: vi.fn().mockResolvedValue({
      success: true,
      next_due: '2026-11-05T00:00:00Z',
      new_interval: 1,
      new_ease: 250,
      xp_awarded: 2
    })
  }
}));

const mockCards: FlashcardItem[] = [
  {
    id: 'fc-00000001',
    scenario_id: 'scen-101',
    scenario_name: 'HER2+ temprano',
    block_id: 'blk-1',
    deck: 'her2-temprano',
    front: '¿Cuál es el beneficio de T-DM1 adyuvante demostrado en el estudio KATHERINE?',
    back: 'Reducción del 50 % en el riesgo de recurrencia invasiva (HR 0.50) en pacientes con enfermedad residual post-neoadyuvancia.',
    detail: 'Ensayo KATHERINE (von Minckwitz et al., NEJM 2019): T-DM1 por 14 ciclos.',
    status: 'published',
    is_due: true,
    intervals: {
      again: '< 10 min',
      hard: '1 d',
      good: '3 d',
      easy: '7 d'
    }
  },
  {
    id: 'fc-00000002',
    scenario_id: 'scen-101',
    scenario_name: 'HER2+ temprano',
    block_id: 'blk-1',
    deck: 'her2-temprano',
    front: '¿Cuál es la duración estándar de trastuzumab adyuvante?',
    back: '1 año de tratamiento (ensayo HERA / B-31 / N9831).',
    detail: 'El ensayo HERA comparó 1 vs 2 años, sin beneficio adicional a 2 años.',
    status: 'published',
    is_due: true,
    intervals: {
      again: '< 10 min',
      hard: '1 d',
      good: '3 d',
      easy: '7 d'
    }
  }
];

describe('F6.2 FlashcardRunner - Sesión de Repaso Espaciado', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('muestra el anverso de la tarjeta y permite voltearla para ver la respuesta', () => {
    const handleFinish = vi.fn();
    const handleExit = vi.fn();

    render(
      <FlashcardRunner
        cards={mockCards}
        deckTitle="HER2+ temprano"
        onFinish={handleFinish}
        onExit={handleExit}
      />
    );

    // Encabezado y barra de progreso
    expect(screen.getByText('HER2+ temprano')).toBeInTheDocument();
    expect(screen.getByText(/1 \/ 2/)).toBeInTheDocument();

    // Anverso
    expect(screen.getByText(/¿Cuál es el beneficio de T-DM1 adyuvante demostrado en el estudio KATHERINE\?/i)).toBeInTheDocument();
    expect(screen.getByText(/Tocar para voltear/i)).toBeInTheDocument();

    // No debe mostrar la respuesta aún
    expect(screen.queryByText(/Reducción del 50 % en el riesgo/i)).not.toBeInTheDocument();

    // Voltear tarjeta
    fireEvent.click(screen.getByText(/Tocar para voltear/i));

    // Debe mostrar la respuesta y los botones SM-2
    expect(screen.getByText(/Reducción del 50 % en el riesgo de recurrencia invasiva/i)).toBeInTheDocument();
    expect(screen.getByText(/Ensayo KATHERINE/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Otra vez/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Difícil/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Bien/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Fácil/i })).toBeInTheDocument();
  });

  it('reencola la tarjeta cuando el residente califica "again" (Otra vez)', async () => {
    const handleFinish = vi.fn();
    const handleExit = vi.fn();

    render(
      <FlashcardRunner
        cards={mockCards}
        deckTitle="HER2+ temprano"
        onFinish={handleFinish}
        onExit={handleExit}
      />
    );

    // Voltear tarjeta 1
    fireEvent.click(screen.getByText(/Tocar para voltear/i));

    // Calificar Otra vez
    fireEvent.click(screen.getByRole('button', { name: /Otra vez/i }));

    await waitFor(() => {
      expect(flashcardService.submitFlashcardReview).toHaveBeenCalledWith('fc-00000001', 'again');
    });

    // Muestra toast de reencolada
    expect(await screen.findByText(/Tarjeta reencolada: la repasarás de nuevo/i)).toBeInTheDocument();

    // Pasa a la tarjeta 2 y el total aumentó a 3 (2 originales + 1 reencolada)
    expect(screen.getByText(/2 \/ 3/)).toBeInTheDocument();
    expect(screen.getByText(/\(\+1 reencoladas\)/i)).toBeInTheDocument();
  });

  it('completa la sesión de repaso y emite el resultado con XP ganado (+2 XP por tarjeta)', async () => {
    const handleFinish = vi.fn();
    const handleExit = vi.fn();

    render(
      <FlashcardRunner
        cards={[mockCards[0]]}
        deckTitle="HER2+ temprano"
        onFinish={handleFinish}
        onExit={handleExit}
      />
    );

    // Voltear
    fireEvent.click(screen.getByText(/Tocar para voltear/i));

    // Calificar Bien
    fireEvent.click(screen.getByRole('button', { name: /Bien/i }));

    await waitFor(() => {
      expect(flashcardService.submitFlashcardReview).toHaveBeenCalledWith('fc-00000001', 'good');
      expect(handleFinish).toHaveBeenCalledWith({
        totalReviewed: 1,
        xpEarned: 2,
        ratingsBreakdown: {
          again: 0,
          hard: 0,
          good: 1,
          easy: 0
        }
      });
    });
  });

  it('permite salir de la sesión con el botón de salida', () => {
    const handleFinish = vi.fn();
    const handleExit = vi.fn();

    render(
      <FlashcardRunner
        cards={mockCards}
        deckTitle="HER2+ temprano"
        onFinish={handleFinish}
        onExit={handleExit}
      />
    );

    fireEvent.click(screen.getByText(/← Salir del repaso/i));
    expect(handleExit).toHaveBeenCalledTimes(1);
  });
});
