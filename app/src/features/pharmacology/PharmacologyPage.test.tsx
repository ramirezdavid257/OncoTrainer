import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import PharmacologyPage from './PharmacologyPage';
import { ThemeProvider } from '../../lib/theme/ThemeContext';
import { SoundProvider } from '../../lib/sound/SoundContext';
import { pharmacologyService } from './services/pharmacologyService';

vi.mock('../auth/AuthContext', () => ({
  useAuth: () => ({
    user: { id: 'user-1' },
    profile: { id: 'user-1', role: 'resident' },
  }),
}));

vi.mock('./services/pharmacologyService', () => ({
  pharmacologyService: {
    getCatalog: vi.fn(),
  },
}));

describe('F7 - PharmacologyPage vademécum y toxicidades CTCAE', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  function renderPharma() {
    return render(
      <MemoryRouter>
        <ThemeProvider>
          <SoundProvider>
            <PharmacologyPage />
          </SoundProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );
  }

  it('muestra estado vacío cuando aún no hay fármacos ni toxicidades publicadas', async () => {
    vi.mocked(pharmacologyService.getCatalog).mockResolvedValueOnce({
      families: [],
      drugs: [],
      toxicities: [],
    });

    renderPharma();

    expect(await screen.findByText('Vademécum en construcción')).toBeInTheDocument();
  });

  it('filtra fármacos publicados, abre ficha con MoA SVG y navega a Toxicidades CTCAE', async () => {
    vi.mocked(pharmacologyService.getCatalog).mockResolvedValueOnce({
      families: [
        {
          id: 'fam-adc',
          slug: 'adc',
          name: 'Conjugados anticuerpo-fármaco',
          short_label: 'ADC',
          mechanism: 'Liberación selectiva de carga citotóxica',
          moa_template: 'adc',
          sort: 1,
        },
      ],
      drugs: [
        {
          id: 'drug-tdxd',
          generic_name: 'Trastuzumab deruxtecán',
          abbreviation: 'T-DXd',
          brand_names: ['Enhertu'],
          family_id: 'fam-adc',
          familyName: 'Conjugados anticuerpo-fármaco',
          mechanism: 'Anticuerpo anti-HER2 unido a inhibidor de topoisomerasa I',
          target: 'HER2',
          moa_template: 'adc',
          routes: ['IV'],
          usual_dosing: '5.4 mg/kg IV cada 21 días',
          premedication: 'Profilaxis antiemética moderada-alta',
          renal_adjustment: 'Sin ajuste inicial en leve-moderada',
          hepatic_adjustment: 'Vigilar bilirrubina en insuficiencia moderada',
          interactions: 'Evitar inhibidores potentes de OATP1B/CYP3A4',
          monitoring: 'SatO2, síntomas respiratorios y FEVI periódica',
          pearls: 'Suspender de inmediato ante sospecha de EPI/neumonitis grado ≥2',
          tiers: [{ tier: 1, available: true, notes: 'Disponible en centro terciario' }],
          adverseEvents: [
            {
              id: 'ae-1',
              toxicity_id: 'tox-ild',
              event: 'Enfermedad pulmonar intersticial (EPI)',
              frequency: '10–15%',
              management: 'Corticoides sistémicos precoces',
              must_know: true,
            },
          ],
        },
      ],
      toxicities: [
        {
          id: 'tox-ild',
          slug: 'neumonitis-epi',
          name: 'Neumonitis / EPI por ADC',
          category: 'Pulmonar',
          ctcae_term: 'Pneumonitis',
          summary: 'Toxicidad pulmonar de vigilancia prioritaria en ADC.',
          grades: [
            {
              grade: 2,
              definition: 'Sintomática, limita actividades instrumentales',
              management: 'Suspender T-DXd e iniciar prednisona 1 mg/kg/día',
              rescue: 'Metilprednisolona IV si progresión',
              resume_rule: 'No reanudar en EPI sintomática grado ≥2',
            },
          ],
        },
      ],
    });

    renderPharma();

    expect(await screen.findByText('Trastuzumab deruxtecán (T-DXd)')).toBeInTheDocument();

    fireEvent.click(screen.getByText('Trastuzumab deruxtecán (T-DXd)'));
    await waitFor(() => {
      expect(screen.getByLabelText('Esquema de mecanismo de acción de Trastuzumab deruxtecán')).toBeInTheDocument();
    });
    expect(screen.getByText('Enfermedad pulmonar intersticial (EPI)')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Cerrar ficha' }));

    fireEvent.click(screen.getByRole('tab', { name: /Toxicidades CTCAE/i }));
    expect(await screen.findByText('Neumonitis / EPI por ADC')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Neumonitis / EPI por ADC'));
    expect(await screen.findByText('Grado 2 (CTCAE v5.0)')).toBeInTheDocument();
  });
});
