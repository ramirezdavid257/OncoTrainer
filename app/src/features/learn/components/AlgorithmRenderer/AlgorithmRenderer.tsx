import React, { useState } from 'react';
import { AlgorithmNode } from '../../../../design-system/components/AlgorithmNode/AlgorithmNode';
import { BranchLabel } from '../../../../design-system/components/BranchLabel/BranchLabel';
import { AlgorithmConnector } from '../../../../design-system/components/AlgorithmConnector/AlgorithmConnector';
import type { AlgorithmNodeItem, AlgorithmEdgeItem } from '../../../../dev/fixtures/algorithmFixtures';
import styles from './AlgorithmRenderer.module.css';

export interface AlgorithmRendererProps {
  nodes: AlgorithmNodeItem[];
  edges: AlgorithmEdgeItem[];
  highlightNodeId?: string;
  partialNodeIds?: string[];
  activeTier?: number | null;
  onSelectTier?: (tier: number | null) => void;
  onNodeClick?: (nodeId: string) => void;
  className?: string;
  showControls?: boolean;
  title?: string;
}

export function AlgorithmRenderer({
  nodes,
  edges,
  highlightNodeId,
  partialNodeIds,
  activeTier: controlledTier,
  onSelectTier,
  onNodeClick,
  className = '',
  showControls = true,
  title = 'Algoritmo de Decisión Clínica'
}: AlgorithmRendererProps): React.ReactElement {
  const [internalTier, setInternalTier] = useState<number | null>(null);
  const currentTier = controlledTier !== undefined ? controlledTier : internalTier;

  const handleTierChange = (tier: number | null) => {
    if (onSelectTier) {
      onSelectTier(tier);
    } else {
      setInternalTier(tier);
    }
  };

  // Filtrar por nodos parciales si se especifica
  const isNodeVisible = (nodeId: string) => {
    if (!partialNodeIds || partialNodeIds.length === 0) return true;
    return partialNodeIds.includes(nodeId);
  };

  const visibleNodes = nodes.filter(n => isNodeVisible(n.id));
  const nodeMap = new Map<string, AlgorithmNodeItem>(nodes.map(n => [n.id, n]));

  // Indexar aristas salientes por from_node
  const outgoingEdgesMap = new Map<string, AlgorithmEdgeItem[]>();
  for (const edge of edges) {
    if (!isNodeVisible(edge.from_node) || !isNodeVisible(edge.to_node)) continue;
    const list = outgoingEdgesMap.get(edge.from_node) || [];
    list.push(edge);
    outgoingEdgesMap.set(edge.from_node, list);
  }

  // Ordenar aristas por 'sort'
  outgoingEdgesMap.forEach(list => list.sort((a, b) => (a.sort || 0) - (b.sort || 0)));

  // Determinar nodos raíz (in-degree = 0 dentro de los visibles)
  const incomingNodeIds = new Set<string>();
  edges.forEach(e => {
    if (isNodeVisible(e.from_node) && isNodeVisible(e.to_node)) {
      incomingNodeIds.add(e.to_node);
    }
  });

  const rootNodes = visibleNodes.filter(n => !incomingNodeIds.has(n.id));
  rootNodes.sort((a, b) => (a.sort || 0) - (b.sort || 0));

  // Renderizar un nodo individual
  const renderSingleNode = (node: AlgorithmNodeItem) => {
    const isHighlighted = node.id === highlightNodeId;
    const isDimmed = currentTier !== null && currentTier !== undefined && node.tiers && !node.tiers.includes(currentTier);

    return (
      <div
        key={node.id}
        className={`${styles.nodeItemWrap} ${isDimmed ? styles.dimmedNode : ''}`}
        onClick={() => onNodeClick?.(node.id)}
        role="button"
        tabIndex={0}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') onNodeClick?.(node.id);
        }}
      >
        <AlgorithmNode
          kind={node.kind}
          kicker={node.kicker}
          title={node.title}
          sub={node.detail}
          reference={node.evidence_level}
          isNew={isHighlighted}
          newLabel="Capítulo actual"
        />

        {/* Callout de Tier si tiene nota de recursos y el tier coincide o está activo */}
        {node.tier_note && (currentTier === null || (node.tiers && node.tiers.includes(currentTier))) && (
          <div className={styles.tierNoteCallout} role="note">
            <span>⚖️</span>
            <div>
              <strong>Consideración de entorno:</strong> {node.tier_note}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Renderizar árbol recursivamente evitando ciclos con visited
  const renderSubtree = (nodeId: string, visited: Set<string>): React.ReactNode => {
    if (visited.has(nodeId)) return null;
    const newVisited = new Set(visited);
    newVisited.add(nodeId);

    const node = nodeMap.get(nodeId);
    if (!node || !isNodeVisible(nodeId)) return null;

    const outgoing = outgoingEdgesMap.get(nodeId) || [];

    if (outgoing.length === 0) {
      return (
        <div key={`sub-${nodeId}`} className={styles.canvasContainer}>
          {renderSingleNode(node)}
        </div>
      );
    }

    if (outgoing.length === 1) {
      const edge = outgoing[0];
      return (
        <div key={`sub-${nodeId}`} className={styles.canvasContainer}>
          {renderSingleNode(node)}
          <div className={styles.branchHeader}>
            <AlgorithmConnector length={24} />
            {edge.label && (
              <BranchLabel tone={edge.tone === 'no' ? 'no' : 'yes'}>
                {edge.label}
              </BranchLabel>
            )}
          </div>
          {renderSubtree(edge.to_node, newVisited)}
        </div>
      );
    }

    // Múltiples ramas (bifurcación en decision)
    return (
      <div key={`sub-${nodeId}`} className={styles.canvasContainer}>
        {renderSingleNode(node)}
        <div className={styles.branchesContainer}>
          {outgoing.map(edge => {
            const childNode = nodeMap.get(edge.to_node);
            if (!childNode || !isNodeVisible(childNode.id)) return null;

            return (
              <div key={`branch-${edge.id}`} className={styles.branchColumn}>
                <div className={styles.branchHeader}>
                  <AlgorithmConnector length={20} />
                  {edge.label ? (
                    <BranchLabel tone={edge.tone === 'no' ? 'no' : 'yes'}>
                      {edge.label}
                    </BranchLabel>
                  ) : (
                    <BranchLabel tone={edge.tone === 'no' ? 'no' : 'yes'}>
                      {edge.tone === 'yes' ? 'SÍ' : edge.tone === 'no' ? 'NO' : 'Opción'}
                    </BranchLabel>
                  )}
                </div>
                {renderSubtree(edge.to_node, newVisited)}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className={`${styles.algorithmWrapper} ${className}`} data-testid="algorithm-renderer">
      {showControls && (
        <div className={styles.controlsBar}>
          <h3 className={styles.controlsTitle}>{title}</h3>
          <div className={styles.tierButtonGroup} role="group" aria-label="Filtro por entorno de recursos">
            <button
              type="button"
              data-testid="tier-filter-all"
              className={`${styles.tierBtn} ${currentTier === null ? styles.tierBtnActive : ''}`}
              onClick={() => handleTierChange(null)}
            >
              Todos los recursos
            </button>
            <button
              type="button"
              data-testid="tier-filter-1"
              className={`${styles.tierBtn} ${currentTier === 1 ? styles.tierBtnActive : ''}`}
              onClick={() => handleTierChange(1)}
            >
              Acceso completo (Tier 1)
            </button>
            <button
              type="button"
              data-testid="tier-filter-2"
              className={`${styles.tierBtn} ${currentTier === 2 ? styles.tierBtnActive : ''}`}
              onClick={() => handleTierChange(2)}
            >
              Pago parcial (Tier 2)
            </button>
            <button
              type="button"
              data-testid="tier-filter-3"
              className={`${styles.tierBtn} ${currentTier === 3 ? styles.tierBtnActive : ''}`}
              onClick={() => handleTierChange(3)}
            >
              Recursos limitados (Tier 3)
            </button>
          </div>
        </div>
      )}

      <div className={styles.canvasContainer}>
        {rootNodes.length === 0 ? (
          <div style={{ padding: 'var(--space-4)', color: 'var(--algorithm-ink-secondary, #5b6670)' }}>
            No hay nodos disponibles para mostrar en este algoritmo.
          </div>
        ) : (
          rootNodes.map(root => renderSubtree(root.id, new Set<string>()))
        )}
      </div>
    </div>
  );
}

export default AlgorithmRenderer;
