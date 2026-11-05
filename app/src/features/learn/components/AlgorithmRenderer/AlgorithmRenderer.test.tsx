import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AlgorithmRenderer from './AlgorithmRenderer';
import {
  FIXTURE_HER2_TEMPRANO_NODES,
  FIXTURE_HER2_TEMPRANO_EDGES
} from '../../../../dev/fixtures/algorithmFixtures';

describe('AlgorithmRenderer (F5.2)', () => {
  it('renderiza todos los 8 nodos del fixture de HER2+ temprano', () => {
    render(
      <AlgorithmRenderer
        nodes={FIXTURE_HER2_TEMPRANO_NODES}
        edges={FIXTURE_HER2_TEMPRANO_EDGES}
      />
    );

    // Verificar los 8 nodos
    expect(screen.getByText(/Biopsia Mamaria y Estadificación: HER2\+/i)).toBeInTheDocument();
    expect(screen.getByText(/¿Estadio clínico inicial ≥ cT2/i)).toBeInTheDocument();
    expect(screen.getByText(/Cirugía Primaria de Entrada/i)).toBeInTheDocument();
    expect(screen.getByText(/Paclitaxel Semanal \+ Trastuzumab/i)).toBeInTheDocument();
    expect(screen.getByText(/Quimioterapia Sistémica \+ Doble Bloqueo/i)).toBeInTheDocument();
    expect(screen.getByText(/¿Respuesta Patológica Completa/i)).toBeInTheDocument();
    expect(screen.getByText(/Completar Trastuzumab ± Pertuzumab/i)).toBeInTheDocument();
    expect(screen.getByText(/Trastuzumab Emtansina \(T-DM1\)/i)).toBeInTheDocument();
  });

  it('renderiza las etiquetas de ramificación clínicas (BranchLabel)', () => {
    render(
      <AlgorithmRenderer
        nodes={FIXTURE_HER2_TEMPRANO_NODES}
        edges={FIXTURE_HER2_TEMPRANO_EDGES}
      />
    );

    expect(screen.getByText('NO (cT1a-b cN0)')).toBeInTheDocument();
    expect(screen.getByText('SÍ (≥ cT2 o cN+)')).toBeInTheDocument();
    expect(screen.getByText('SÍ (pCR: ypT0/is ypN0)')).toBeInTheDocument();
    expect(screen.getByText('NO (Residual: ypT+ o ypN+)')).toBeInTheDocument();
  });

  it('soporta modo parcial filtrando nodos hasta el capítulo actual', () => {
    const partialIds = ['node-1-diag', 'node-2-stage-dec', 'node-3-surgery'];

    render(
      <AlgorithmRenderer
        nodes={FIXTURE_HER2_TEMPRANO_NODES}
        edges={FIXTURE_HER2_TEMPRANO_EDGES}
        partialNodeIds={partialIds}
        highlightNodeId="node-3-surgery"
      />
    );

    // Los primeros 3 están
    expect(screen.getByText(/Biopsia Mamaria y Estadificación/i)).toBeInTheDocument();
    expect(screen.getByText(/¿Estadio clínico inicial ≥ cT2/i)).toBeInTheDocument();
    expect(screen.getByText(/Cirugía Primaria de Entrada/i)).toBeInTheDocument();

    // El nodo 3 está resaltado con "Capítulo actual"
    expect(screen.getByText('Capítulo actual')).toBeInTheDocument();

    // Los nodos posteriores NO deben aparecer
    expect(screen.queryByText(/Trastuzumab Emtansina \(T-DM1\)/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Quimioterapia Sistémica \+ Doble Bloqueo/i)).not.toBeInTheDocument();
  });

  it('permite cambiar el filtro de Tier y muestra las notas de recursos de cada entorno', () => {
    const onSelectTier = vi.fn();

    render(
      <AlgorithmRenderer
        nodes={FIXTURE_HER2_TEMPRANO_NODES}
        edges={FIXTURE_HER2_TEMPRANO_EDGES}
        onSelectTier={onSelectTier}
      />
    );

    // Clic en botón Recursos limitados (Tier 3)
    const tier3Btn = screen.getByTestId('tier-filter-3');
    fireEvent.click(tier3Btn);

    expect(onSelectTier).toHaveBeenCalledWith(3);

    // Verificar notas de entorno para recursos limitados
    expect(screen.getByText(/En Recursos limitados \(Tier 3\): consideración de duración 6 meses \(PERSEPHONE\)/i)).toBeInTheDocument();
  });

  it('permite interactuar con los nodos mediante onNodeClick', () => {
    const onNodeClick = vi.fn();

    render(
      <AlgorithmRenderer
        nodes={FIXTURE_HER2_TEMPRANO_NODES}
        edges={FIXTURE_HER2_TEMPRANO_EDGES}
        onNodeClick={onNodeClick}
      />
    );

    const katherineNode = screen.getByText(/Trastuzumab Emtansina \(T-DM1\)/i);
    fireEvent.click(katherineNode);

    expect(onNodeClick).toHaveBeenCalledWith('node-8-katherine');
  });
});
