import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import DevKitPage from './DevKitPage';

describe('DevKitPage', () => {
  it('renders institutional header and 14 sections', () => {
    render(<DevKitPage />);

    expect(screen.getByText('OncoTrainer UI System')).toBeInTheDocument();
    expect(screen.getByText('1. Paleta de Color & Tipografía')).toBeInTheDocument();
    expect(screen.getByText('2. Botones & Acciones')).toBeInTheDocument();
    expect(screen.getByText('3. Badges de Recurso & Estados')).toBeInTheDocument();
    expect(screen.getByText('4. Chips de Fármacos Oncológicos')).toBeInTheDocument();
    expect(screen.getByText('5. Ficha de Ensayo Clínico')).toBeInTheDocument();
    expect(screen.getByText('6. Opciones de Pregunta Clínica (4 Estados)')).toBeInTheDocument();
    expect(screen.getByText('7. Panel de Retroalimentación Post-Respuesta')).toBeInTheDocument();
    expect(screen.getByText('8. Flashcard (Anverso / Reverso)')).toBeInTheDocument();
    expect(screen.getByText('9. Nodos de Algoritmo Clínico')).toBeInTheDocument();
    expect(screen.getByText('10. Progresión, Stepper & Gamificación')).toBeInTheDocument();
    expect(screen.getByText('11. Barra de Navegación Inferior (5 Tabs)')).toBeInTheDocument();
    expect(screen.getByText('12. Entradas de Datos & Controles')).toBeInTheDocument();
    expect(screen.getByText('13. Estado Vacío & Notificación Toast')).toBeInTheDocument();
    expect(screen.getByText('14. Componentes de Composición')).toBeInTheDocument();
    expect(screen.getByText(/DATOS DE EJEMPLO \(FIXTURE\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Prueba visual con etiqueta de diseño extensa/i)).toBeInTheDocument();
  });

  it('toggles viewport simulation width', () => {
    render(<DevKitPage />);

    const frame = screen.getByTestId('devkit-main-frame');
    const fullBtn = screen.getByRole('button', { name: /^completo$/i });
    const mobileBtn = screen.getByRole('button', { name: /390 px/i });

    expect(frame.className).toContain('frameNarrow');
    fireEvent.click(fullBtn);
    expect(frame.className).toContain('frameWide');
    fireEvent.click(mobileBtn);
    expect(frame.className).toContain('frameNarrow');
  });

  it('handles interactive selection and sheet modal', () => {
    render(<DevKitPage />);

    // Test AnswerOption click
    const optionA = screen.getByText('Trastuzumab + Emtansina (T-DM1) en monoterapia');
    fireEvent.click(optionA);

    // Test Sheet open and close
    const openSheetBtn = screen.getByRole('button', { name: /abrir ficha de trastuzumab en sheet/i });
    fireEvent.click(openSheetBtn);

    expect(screen.getByRole('dialog', { name: 'Ficha Farmacológica: Trastuzumab' })).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: /entendido \/ cerrar/i });
    fireEvent.click(closeBtn);

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
