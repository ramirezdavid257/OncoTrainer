import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../../App';
import { supabase } from '../../lib/supabase';

vi.mock('../../lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(),
      signInWithOAuth: vi.fn(),
      signOut: vi.fn()
    },
    from: vi.fn()
  }
}));

describe('F2.3 - Navegación de 5 pestañas y control de rol en /admin', () => {
  const residentUser = { id: 'resident-1', email: 'residente@oncotrainer.org' };
  const residentProfile = {
    id: 'resident-1',
    role: 'resident',
    full_name: 'Dra. María González',
    institution: 'Hospital Central',
    country: 'Venezuela',
    residency_year: 2,
    default_tier: 2,
    onboarding_done: true
  };

  const editorUser = { id: 'editor-1', email: 'editor@oncotrainer.org' };
  const editorProfile = {
    id: 'editor-1',
    role: 'editor',
    full_name: 'Dr. David Ramírez',
    institution: 'Centro Oncológico',
    country: 'Venezuela',
    default_tier: 1,
    onboarding_done: true
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders /inicio with user greeting, stats, and EmptyState for resident', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: residentUser } },
      error: null
    } as never);
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn(), id: 'sub-1', callback: vi.fn() } }
    } as never);
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockResolvedValue({ data: [], error: null }),
      maybeSingle: vi.fn().mockResolvedValue({ data: residentProfile, error: null })
    } as never);

    render(
      <MemoryRouter initialEntries={['/inicio']}>
        <App />
      </MemoryRouter>
    );

    expect(await screen.findByText(/Hola, Dra\. María González/i)).toBeInTheDocument();
    expect(screen.getByText(/Hospital Central/i)).toBeInTheDocument();
    expect(screen.getByText('Tu panel clínico está listo')).toBeInTheDocument();
  });

  it('allows navigation across tabs: /inicio, /aprender, /practicar, /farmacologia, /perfil', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: residentUser } },
      error: null
    } as never);
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn(), id: 'sub-1', callback: vi.fn() } }
    } as never);
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockResolvedValue({ data: [], error: null }),
      maybeSingle: vi.fn().mockResolvedValue({ data: residentProfile, error: null })
    } as never);

    render(
      <MemoryRouter initialEntries={['/inicio']}>
        <App />
      </MemoryRouter>
    );

    // Initial /inicio loaded
    expect(await screen.findByText(/Hola, Dra\. María González/i, {}, { timeout: 5000 })).toBeInTheDocument();

    // Navigate to Aprender
    const aprenderTab = screen.getByRole('button', { name: /aprender/i });
    fireEvent.click(aprenderTab);
    expect(await screen.findByText(/Rutas de Decisión Oncológica/i, {}, { timeout: 5000 })).toBeInTheDocument();

    // Navigate to Practicar
    const practicarTab = screen.getByRole('button', { name: /practicar/i });
    fireEvent.click(practicarTab);
    expect(await screen.findByText('Sin casos clínicos publicados', {}, { timeout: 5000 })).toBeInTheDocument();

    // Navigate to Fármacos (/farmacologia)
    const farmacosTab = screen.getByRole('button', { name: /fármacos/i });
    fireEvent.click(farmacosTab);
    expect(await screen.findByText('Vademécum en construcción', {}, { timeout: 5000 })).toBeInTheDocument();

    // Navigate to Perfil
    const perfilTab = screen.getByRole('button', { name: /perfil/i });
    fireEvent.click(perfilTab);
    expect(await screen.findByText('Dra. María González', {}, { timeout: 5000 })).toBeInTheDocument();
    expect(screen.getByText(/Residente R2/i)).toBeInTheDocument();
  }, 15000);

  it('prevents regular resident from accessing /admin and redirects to /inicio', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: residentUser } },
      error: null
    } as never);
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn(), id: 'sub-1', callback: vi.fn() } }
    } as never);
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockResolvedValue({ data: [], error: null }),
      maybeSingle: vi.fn().mockResolvedValue({ data: residentProfile, error: null })
    } as never);

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    // Should redirect to /inicio
    await waitFor(() => {
      expect(screen.getByText(/Hola, Dra\. María González/i)).toBeInTheDocument();
    });
    expect(screen.queryByText('Mesa de Revisión Editorial')).not.toBeInTheDocument();
  });

  it('grants access to /admin when user has editor role', async () => {
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: editorUser } },
      error: null
    } as never);
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn(), id: 'sub-2', callback: vi.fn() } }
    } as never);
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      maybeSingle: vi.fn().mockResolvedValue({ data: editorProfile, error: null })
    } as never);

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <App />
      </MemoryRouter>
    );

    expect(await screen.findByText('Mesa de Revisión Editorial')).toBeInTheDocument();
    expect(screen.getByText('Cola de revisión')).toBeInTheDocument();
    expect(screen.getByText('Fuentes autorizadas')).toBeInTheDocument();
  });
});
