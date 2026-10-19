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
        options={['Tier 1', 'Tier 2', 'Tier 3']}
        onChange={handleChange}
      />
    );
    expect(screen.getByLabelText('Nivel de recursos')).toBeInTheDocument();
    const select = screen.getByRole('combobox');
    fireEvent.change(select, { target: { value: 'Tier 2' } });
    expect(handleChange).toHaveBeenCalled();
  });
});
