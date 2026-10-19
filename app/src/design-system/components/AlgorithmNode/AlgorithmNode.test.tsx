import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AlgorithmNode from './AlgorithmNode';

describe('AlgorithmNode', () => {
  it('renders start node', () => {
    render(<AlgorithmNode kind="start" title="Cáncer de Mama Temprano HER2+" kicker="Punto de partida" />);
    expect(screen.getByText('Cáncer de Mama Temprano HER2+')).toBeInTheDocument();
    expect(screen.getByText(/punto de partida/i)).toBeInTheDocument();
  });

  it('renders decision diamond node', () => {
    render(<AlgorithmNode kind="decision" title="¿Respuesta Patológica Completa (pCR)?" />);
    expect(screen.getByText('¿Respuesta Patológica Completa (pCR)?')).toBeInTheDocument();
  });

  it('renders outcome node with isNew highlight flag', () => {
    render(
      <AlgorithmNode
        kind="outcome"
        title="Trastuzumab Emtansina (T-DM1) 14 ciclos"
        isNew={true}
        newLabel="Estándar 2019"
        reference="Ensayo KATHERINE"
      />
    );
    expect(screen.getByText('Trastuzumab Emtansina (T-DM1) 14 ciclos')).toBeInTheDocument();
    expect(screen.getByText('Estándar 2019')).toBeInTheDocument();
    expect(screen.getByText('Ensayo KATHERINE')).toBeInTheDocument();
  });
});
