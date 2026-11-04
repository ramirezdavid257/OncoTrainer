import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Select from './Select';

describe('Select', () => {
  it('renders select with options and label', () => {
    const handleChange = vi.fn();
    render(
      <Select
        id="tier-select"
        label="Nivel de recursos"
        options={['Acceso completo', 'Recursos limitados con pago parcial', 'Recursos limitados']}
        onChange={handleChange}
      />
    );
    expect(screen.getByLabelText('Nivel de recursos')).toBeInTheDocument();
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'Recursos limitados con pago parcial' } });
    expect(handleChange).toHaveBeenCalled();
  });
});
