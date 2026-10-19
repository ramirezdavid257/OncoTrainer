import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AlgorithmConnector from './AlgorithmConnector';

describe('AlgorithmConnector', () => {
  it('renders line and arrow icon with aria-hidden', () => {
    const { container } = render(<AlgorithmConnector length={32} />);
    const wrapper = container.querySelector('[aria-hidden="true"]');
    expect(wrapper).toBeInTheDocument();
    const line = wrapper?.querySelector('div');
    expect(line).toHaveStyle({ height: '32px' });
  });
});
