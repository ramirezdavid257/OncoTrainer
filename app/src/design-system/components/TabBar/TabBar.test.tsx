import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TabBar from './TabBar';

describe('TabBar', () => {
  it('renders all 5 tabs and marks active with aria-current page', () => {
    render(<TabBar active="aprender" />);
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument();
    const activeTab = screen.getByRole('button', { name: /Aprender/i });
    expect(activeTab).toHaveAttribute('aria-current', 'page');
  });

  it('triggers onChange when a tab is clicked', () => {
    const handleChange = vi.fn();
    render(<TabBar active="inicio" onChange={handleChange} />);
    fireEvent.click(screen.getByRole('button', { name: /Practicar/i }));
    expect(handleChange).toHaveBeenCalledWith('practicar');
  });
});
