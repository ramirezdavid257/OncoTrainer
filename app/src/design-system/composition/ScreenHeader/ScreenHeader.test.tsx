import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ScreenHeader from './ScreenHeader';

describe('ScreenHeader', () => {
  it('renders title, kicker and triggers onBack', () => {
    const handleBack = vi.fn();
    render(
      <ScreenHeader
        title="Caso Clínico #1"
        kicker="HER2+ Temprano · Adyuvancia"
        onBack={handleBack}
      />
    );
    expect(screen.getByText('Caso Clínico #1')).toBeInTheDocument();
    expect(screen.getByText('HER2+ Temprano · Adyuvancia')).toBeInTheDocument();
    const backBtn = screen.getByRole('button', { name: /Volver/i });
    fireEvent.click(backBtn);
    expect(handleBack).toHaveBeenCalledTimes(1);
  });
});
