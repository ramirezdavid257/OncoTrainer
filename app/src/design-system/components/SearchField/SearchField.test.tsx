import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import SearchField from './SearchField';

describe('SearchField', () => {
  it('renders input with label and placeholder', () => {
    render(<SearchField id="farmaco-search" label="Buscar fármaco" placeholder="Ej. Trastuzumab..." />);
    expect(screen.getByLabelText('Buscar fármaco')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Ej. Trastuzumab...')).toBeInTheDocument();
  });

  it('handles typing change event', () => {
    const handleChange = vi.fn();
    render(<SearchField onChange={handleChange} placeholder="Buscar..." />);
    const input = screen.getByPlaceholderText('Buscar...');
    fireEvent.change(input, { target: { value: 'Osimertinib' } });
    expect(handleChange).toHaveBeenCalled();
  });
});
