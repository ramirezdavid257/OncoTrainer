import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AnswerOption from './AnswerOption';

describe('AnswerOption', () => {
  it('renders interactive default state', () => {
    const handleClick = vi.fn();
    render(
      <AnswerOption letter="A" onClick={handleClick}>
        Opción A
      </AnswerOption>
    );
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(btn);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('renders selected state with tag and aria-pressed true', () => {
    render(
      <AnswerOption letter="B" state="selected">
        Opción B
      </AnswerOption>
    );
    const btn = screen.getByRole('button');
    expect(btn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Seleccionada')).toBeInTheDocument();
  });

  it('renders correct state as non-button element with tag', () => {
    render(
      <AnswerOption letter="C" state="correct">
        Opción C Correcta
      </AnswerOption>
    );
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByText('Correcta')).toBeInTheDocument();
  });

  it('renders incorrect state with tag', () => {
    render(
      <AnswerOption letter="D" state="incorrect">
        Opción D Incorrecta
      </AnswerOption>
    );
    expect(screen.getByText('Incorrecta')).toBeInTheDocument();
  });
});
