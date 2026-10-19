import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProgressBar from './ProgressBar';

describe('ProgressBar', () => {
  it('renders label, percentage and accessible progressbar', () => {
    render(<ProgressBar label="Ruta HER2+" value={75} />);
    expect(screen.getByText('Ruta HER2+')).toBeInTheDocument();
    expect(screen.getByText('75% completado')).toBeInTheDocument();
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '75');
  });

  it('renders progress milestone marks', () => {
    render(
      <ProgressBar
        value={50}
        marks={[
          { label: 'Cap 1' },
          { label: 'Cap 2', current: true },
          { label: 'Cap 3' }
        ]}
      />
    );
    expect(screen.getByText('Cap 1')).toBeInTheDocument();
    expect(screen.getByText('Cap 2')).toBeInTheDocument();
  });
});
