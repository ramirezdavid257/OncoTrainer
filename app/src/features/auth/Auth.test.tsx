import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import WelcomePage from './WelcomePage';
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
});
