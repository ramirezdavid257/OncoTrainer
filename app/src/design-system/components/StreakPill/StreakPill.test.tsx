import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import StreakPill from './StreakPill';

describe('StreakPill', () => {
  it('renders days of study streak', () => {
    render(<StreakPill days={14} />);
    expect(screen.getByText('14 días de racha')).toBeInTheDocument();
  });
});
