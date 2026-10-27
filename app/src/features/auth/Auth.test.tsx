import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import WelcomePage from './WelcomePage';
import { parseOAuthError } from './oauthErrors';
import { ProtectedRoute } from './ProtectedRoute';
import { AuthProvider } from './AuthContext';
import { supabase } from '../../lib/supabase';

// Mock de Supabase client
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

describe('F2.1 - Autenticación y Bienvenida', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: null },
      error: null
    } as never);
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn(), id: 'mock-sub', callback: vi.fn() } }
    } as never);
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnValue({
        eq: vi.fn().mockReturnValue({
          maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null })
        })
      })
    } as never);
  });

  it('renders WelcomePage with single Google sign in button and academic notes', async () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <WelcomePage />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('OncoTrainer')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /continuar con google/i })).toBeInTheDocument();
    expect(screen.getByText(/acceso exclusivo para residentes/i)).toBeInTheDocument();
  });

  it('triggers Google OAuth on button click', async () => {
    vi.mocked(supabase.auth.signInWithOAuth).mockResolvedValue({
      data: { url: 'https://accounts.google.com/o/oauth2', provider: 'google' },
      error: null
    } as never);

    render(
      <MemoryRouter>
        <AuthProvider>
          <WelcomePage />
        </AuthProvider>
      </MemoryRouter>
    );

    const btn = screen.getByRole('button', { name: /continuar con google/i });
    await waitFor(() => {
      expect(btn).not.toBeDisabled();
    });
    fireEvent.click(btn);

    await waitFor(() => {
      expect(supabase.auth.signInWithOAuth).toHaveBeenCalledWith({
        provider: 'google',
        options: {
          redirectTo: expect.any(String)
        }
      });
    });
  });

  it('ProtectedRoute redirects unauthenticated user to /', async () => {
    render(
      <MemoryRouter initialEntries={['/inicio']}>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<div>Pantalla de Bienvenida</div>} />
            <Route
              path="/inicio"
              element={
                <ProtectedRoute>
                  <div>Panel de Inicio Protegido</div>
                </ProtectedRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Pantalla de Bienvenida')).toBeInTheDocument();
    });
    expect(screen.queryByText('Panel de Inicio Protegido')).not.toBeInTheDocument();
  });

  describe('F2-ajustes · Errores de OAuth visibles en WelcomePage', () => {
    it('parseOAuthError handles "Unable to exchange external code" from query search and hash', () => {
      const fromSearch = parseOAuthError('?error=access_denied&error_description=Unable+to+exchange+external+code', '');
      expect(fromSearch).toContain('No fue posible canjear el código de autorización externo');

      const fromHash = parseOAuthError('', '#error=access_denied&error_description=Unable%20to%20exchange%20external%20code');
      expect(fromHash).toContain('No fue posible canjear el código de autorización externo');

      const accessDenied = parseOAuthError('?error=access_denied', '');
      expect(accessDenied).toContain('Acceso denegado');
    });

    it('renders Toast tone="alert" with translated message when URL has OAuth error and cleans URL', async () => {
      const originalSearch = window.location.search;
      const originalReplaceState = window.history.replaceState;
      const replaceStateSpy = vi.fn();
      window.history.replaceState = replaceStateSpy;

      // Simulate query params from OAuth callback
      delete (window as unknown as { location: unknown }).location;
      (window as unknown as { location: unknown }).location = {
        search: '?error=access_denied&error_description=Unable+to+exchange+external+code',
        hash: '',
        pathname: '/'
      };

      render(
        <MemoryRouter>
          <AuthProvider>
            <WelcomePage />
          </AuthProvider>
        </MemoryRouter>
      );

      expect(screen.getByText(/No fue posible canjear el código de autorización externo/i)).toBeInTheDocument();
      expect(replaceStateSpy).toHaveBeenCalledWith({}, expect.any(String), '/');

      // Restore
      window.history.replaceState = originalReplaceState;
      (window as unknown as { location: unknown }).location = {
        search: originalSearch,
        hash: '',
        pathname: '/'
      };
    });
  });

  describe('F2-ajustes · Sesión sin perfil (profile === null)', () => {
    const mockUser = {
      id: 'usr-empty-profile-123',
      email: 'test@hospital.edu',
      app_metadata: {},
      user_metadata: {},
      aud: 'authenticated',
      created_at: new Date().toISOString()
    };

    it('WelcomePage renders ErrorState with Reintentar and Cerrar sesión when user exists but profile is null', async () => {
      vi.mocked(supabase.auth.getSession).mockResolvedValue({
        data: { session: { user: mockUser } as never },
        error: null
      } as never);
      vi.mocked(supabase.auth.signOut).mockResolvedValue({ error: null } as never);

      render(
        <MemoryRouter>
          <AuthProvider>
            <WelcomePage />
          </AuthProvider>
        </MemoryRouter>
      );

      expect(await screen.findByText('Error al cargar perfil')).toBeInTheDocument();
      expect(screen.getByText(/Existe una sesión activa pero no se pudieron obtener los datos de tu perfil/i)).toBeInTheDocument();

      const retryBtn = screen.getByRole('button', { name: /Reintentar/i });
      const signOutBtn = screen.getByRole('button', { name: /Cerrar sesión/i });
      expect(retryBtn).toBeInTheDocument();
      expect(signOutBtn).toBeInTheDocument();

      fireEvent.click(signOutBtn);
      await waitFor(() => {
        expect(supabase.auth.signOut).toHaveBeenCalledTimes(1);
      });
    });

    it('ProtectedRoute blocks access and renders ErrorState when user has active session but profile is null', async () => {
      vi.mocked(supabase.auth.getSession).mockResolvedValue({
        data: { session: { user: mockUser } as never },
        error: null
      } as never);
      vi.mocked(supabase.auth.signOut).mockResolvedValue({ error: null } as never);

      render(
        <MemoryRouter initialEntries={['/inicio']}>
          <AuthProvider>
            <Routes>
              <Route
                path="/inicio"
                element={
                  <ProtectedRoute>
                    <div>Contenido Clínico Protegido Secreto</div>
                  </ProtectedRoute>
                }
              />
            </Routes>
          </AuthProvider>
        </MemoryRouter>
      );

      expect(await screen.findByText('Error al cargar perfil')).toBeInTheDocument();
      expect(screen.queryByText('Contenido Clínico Protegido Secreto')).not.toBeInTheDocument();

      const retryBtn = screen.getByRole('button', { name: /Reintentar/i });
      const signOutBtn = screen.getByRole('button', { name: /Cerrar sesión/i });
      expect(retryBtn).toBeInTheDocument();
      expect(signOutBtn).toBeInTheDocument();

      fireEvent.click(signOutBtn);
      await waitFor(() => {
        expect(supabase.auth.signOut).toHaveBeenCalledTimes(1);
      });
    });
  });
});
