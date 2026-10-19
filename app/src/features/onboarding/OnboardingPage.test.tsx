import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import OnboardingPage from './OnboardingPage';
import { AuthProvider } from '../auth/AuthContext';
import { supabase } from '../../lib/supabase';

vi.mock('../../lib/supabase', () => ({
  supabase: {
    auth: {
      getSession: vi.fn(),
      onAuthStateChange: vi.fn(),
      signInWithOAuth: vi.fn(),
      signInWithPassword: vi.fn(),
      signOut: vi.fn()
    },
    from: vi.fn()
  }
}));

describe('F2.2 - Onboarding en 4 pasos', () => {
  const mockUser = { id: 'test-user-123', email: 'medico@oncotrainer.org' };
  const mockProfile = {
    id: 'test-user-123',
    role: 'resident',
    declared_role: 'resident',
    full_name: 'Dr. Test',
    onboarding_done: false,
    default_tier: 2,
    interest_block_ids: []
  };

  const mockBlocks = [
    { id: 'block-mama', name: 'Mama', sort: 10, status: 'published' },
    { id: 'block-pulmon', name: 'Pulmón y tórax', sort: 20, status: 'published' }
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(supabase.auth.getSession).mockResolvedValue({
      data: { session: { user: mockUser } },
      error: null
    } as never);
    vi.mocked(supabase.auth.onAuthStateChange).mockReturnValue({
      data: { subscription: { unsubscribe: vi.fn(), id: 'mock-sub', callback: vi.fn() } }
    } as never);

    vi.mocked(supabase.from).mockImplementation((table: string) => {
      if (table === 'blocks') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          order: vi.fn().mockResolvedValue({ data: mockBlocks, error: null })
        } as never;
      }
      return {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({ data: mockProfile, error: null }),
        update: vi.fn().mockReturnValue({
          eq: vi.fn().mockResolvedValue({ error: null })
        })
      } as never;
    });
  });

  it('renders Step 1 and validates required fields before moving to Step 2', async () => {
    render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <AuthProvider>
          <OnboardingPage />
        </AuthProvider>
      </MemoryRouter>
    );

    // Step 1 title
    expect(await screen.findByText(/1\. Rol y Formación Médica/i)).toBeInTheDocument();
    expect(screen.getByText('Paso 1 de 4')).toBeInTheDocument();

    const continueBtn = screen.getByRole('button', { name: /continuar/i });
    fireEvent.click(continueBtn);

    // Validation error when institution is empty
    expect(await screen.findByText(/por favor, indica tu hospital o institución/i)).toBeInTheDocument();

    // Fill institution and country
    const instInput = screen.getByLabelText(/hospital o institución/i);
    fireEvent.change(instInput, { target: { value: 'Hospital Universitario' } });

    fireEvent.click(continueBtn);

    // Successfully transitioned to Step 2
    expect(await screen.findByText(/2\. Bloques de Interés/i)).toBeInTheDocument();
    expect(screen.getByText('Paso 2 de 4')).toBeInTheDocument();
  });

  it('navigates through steps 2, 3 and 4 with dynamic blocks from Supabase', async () => {
    render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <AuthProvider>
          <OnboardingPage />
        </AuthProvider>
      </MemoryRouter>
    );

    // Fill Step 1
    const instInput = await screen.findByLabelText(/hospital o institución/i);
    fireEvent.change(instInput, { target: { value: 'Hospital Clínico' } });
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 2: Dynamic blocks loaded from Supabase
    expect(await screen.findByText(/2\. Bloques de Interés/i)).toBeInTheDocument();
    const lungChip = await screen.findByRole('button', { name: /pulmón y tórax/i });
    fireEvent.click(lungChip);
    expect(lungChip).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 3: Hospital Tiers
    expect(await screen.findByText(/3\. Recursos del Hospital/i)).toBeInTheDocument();
    expect(screen.getByText(/Tier 1 — Óptimo/i)).toBeInTheDocument();
    expect(screen.getByText(/Tier 2 — Intermedio/i)).toBeInTheDocument();
    expect(screen.getByText(/Tier 3 — Restringido/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 4: Diagnostic Test
    expect(await screen.findByText(/4\. Diagnóstico Inicial/i)).toBeInTheDocument();
    expect(screen.getByText('Disponible cuando haya casos publicados')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /finalizar y comenzar/i })).toBeInTheDocument();
  });

  it('shows editorial verification notice when user declares specialist and does not send role in update', async () => {
    const updateSpy = vi.fn().mockReturnValue({
      eq: vi.fn().mockResolvedValue({ error: null })
    });

    vi.mocked(supabase.from).mockImplementation((table: string) => {
      if (table === 'blocks') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          order: vi.fn().mockResolvedValue({ data: mockBlocks, error: null })
        } as never;
      }
      return {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({ data: mockProfile, error: null }),
        update: updateSpy
      } as never;
    });

    render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <AuthProvider>
          <Routes>
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/inicio" element={<div>Panel de Inicio Destino</div>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>
    );

    // Step 1: Select Specialist
    const specialistBtn = await screen.findByRole('button', { name: /médico especialista/i });
    fireEvent.click(specialistBtn);

    const instInput = screen.getByLabelText(/hospital o institución/i);
    fireEvent.change(instInput, { target: { value: 'Centro Médico Oncológico' } });
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 2: Blocks
    expect(await screen.findByText(/2\. Bloques de Interés/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 3: Tiers
    expect(await screen.findByText(/3\. Recursos del Hospital/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 4: Diagnostic + Specialist notice
    expect(await screen.findByText(/4\. Diagnóstico Inicial/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Tu perfil de especialista será verificado por el equipo editorial/i)
    ).toBeInTheDocument();

    const finishBtn = screen.getByRole('button', { name: /finalizar y comenzar/i });
    fireEvent.click(finishBtn);

    await waitFor(() => {
      expect(updateSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          declared_role: 'specialist',
          years_experience: 2,
          institution: 'Centro Médico Oncológico',
          country: 'Venezuela',
          interest_block_ids: expect.any(Array),
          default_tier: 2,
          onboarding_done: true
        })
      );
    });

    // CRITICAL: verify 'role' is NEVER sent in the update payload
    const updateCallArg = updateSpy.mock.calls[0][0];
    expect(updateCallArg).not.toHaveProperty('role');

    await waitFor(() => {
      expect(screen.getByText('Panel de Inicio Destino')).toBeInTheDocument();
    });
  });

  it('displays Supabase error message in Toast alert on failure', async () => {
    const updateSpy = vi.fn().mockReturnValue({
      eq: vi.fn().mockResolvedValue({ error: new Error('Fallo de conexión RLS') })
    });

    vi.mocked(supabase.from).mockImplementation((table: string) => {
      if (table === 'blocks') {
        return {
          select: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          order: vi.fn().mockResolvedValue({ data: mockBlocks, error: null })
        } as never;
      }
      return {
        select: vi.fn().mockReturnThis(),
        eq: vi.fn().mockReturnThis(),
        maybeSingle: vi.fn().mockResolvedValue({ data: mockProfile, error: null }),
        update: updateSpy
      } as never;
    });

    render(
      <MemoryRouter initialEntries={['/onboarding']}>
        <AuthProvider>
          <OnboardingPage />
        </AuthProvider>
      </MemoryRouter>
    );

    // Step 1
    const instInput = await screen.findByLabelText(/hospital o institución/i);
    fireEvent.change(instInput, { target: { value: 'Hospital Central' } });
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 2
    expect(await screen.findByText(/2\. Bloques de Interés/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 3
    expect(await screen.findByText(/3\. Recursos del Hospital/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));

    // Step 4
    expect(await screen.findByText(/4\. Diagnóstico Inicial/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /finalizar y comenzar/i }));

    // Toast with alert tone should display the error
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Error guardando perfil: Fallo de conexión RLS/i)).toBeInTheDocument();
  });
});
