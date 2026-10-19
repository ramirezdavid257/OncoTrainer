import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { useRef, useState } from 'react';
import Sheet from './Sheet';

function SheetTestHarness() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <div>
      <button ref={triggerRef} onClick={() => setIsOpen(true)}>
        Abrir Ficha
      </button>
      <Sheet
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Ficha de Trastuzumab"
        triggerRef={triggerRef}
      >
        <p>Detalles farmacológicos</p>
      </Sheet>
    </div>
  );
}

describe('Sheet', () => {
  it('renders modal content when open', () => {
    render(<SheetTestHarness />);
    expect(screen.queryByText('Ficha de Trastuzumab')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Abrir Ficha/i }));
    expect(screen.getByText('Ficha de Trastuzumab')).toBeInTheDocument();
    expect(screen.getByText('Detalles farmacológicos')).toBeInTheDocument();
  });

  it('closes on Escape key press and restores focus to trigger button', () => {
    render(<SheetTestHarness />);
    const openBtn = screen.getByRole('button', { name: /Abrir Ficha/i });
    openBtn.focus();
    expect(document.activeElement).toBe(openBtn);

    fireEvent.click(openBtn);
    expect(screen.getByText('Ficha de Trastuzumab')).toBeInTheDocument();

    // Press Escape
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByText('Ficha de Trastuzumab')).not.toBeInTheDocument();
    expect(document.activeElement).toBe(openBtn);
  });
});
