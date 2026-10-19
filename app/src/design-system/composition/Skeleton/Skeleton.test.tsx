import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Skeleton from './Skeleton';

describe('Skeleton', () => {
  it('renders with variant and aria-hidden', () => {
    const { container } = render(<Skeleton variant="card" height={100} />);
    const el = container.querySelector('[aria-hidden="true"]');
    expect(el).toBeInTheDocument();
    expect(el).toHaveStyle({ height: '100px' });
  });
});
