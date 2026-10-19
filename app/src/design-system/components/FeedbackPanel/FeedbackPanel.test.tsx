import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FeedbackPanel from './FeedbackPanel';

describe('FeedbackPanel', () => {
  it('renders correct state with XP and rationale', () => {
    render(
      <FeedbackPanel
        correct={true}
        xp={15}
        guideline="NCCN v2.2024"
        rationale="El ensayo KATHERINE demostró beneficio significativo."
      />
    );
    expect(screen.getByText(/Respuesta Correcta/)).toBeInTheDocument();
    expect(screen.getByText(/\(\+15 XP\)/)).toBeInTheDocument();
    expect(screen.getByText('NCCN v2.2024')).toBeInTheDocument();
    expect(screen.getByText(/El ensayo KATHERINE/)).toBeInTheDocument();
  });

  it('renders incorrect state with other explanations and report button', () => {
    const handleReport = vi.fn();
    render(
      <FeedbackPanel
        correct={false}
        others={[{ letter: 'B', text: 'Mantener trastuzumab es subóptimo.' }]}
        onReport={handleReport}
      />
    );
    expect(screen.getByText(/Respuesta Incorrecta/)).toBeInTheDocument();
    expect(screen.getByText(/Mantener trastuzumab/)).toBeInTheDocument();
    const reportBtn = screen.getByRole('button', { name: /Reportar errata/i });
    fireEvent.click(reportBtn);
    expect(handleReport).toHaveBeenCalledTimes(1);
  });
});
