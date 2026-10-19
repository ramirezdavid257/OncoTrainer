import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import XpPill from './XpPill';

describe('XpPill', () => {
  it('renders points with XP tag', () => {
    render(<XpPill points="1.450" />);
    expect(screen.getByText('XP')).toBeInTheDocument();
    expect(screen.getByText('1.450 pts')).toBeInTheDocument();
  });
});
