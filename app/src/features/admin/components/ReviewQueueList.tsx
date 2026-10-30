import React, { useState } from 'react';
import { StatusChip, Button } from '../../../design-system';
import type { ReviewQueueItem, ContentPipelineSummaryItem } from '../services/adminService';
import styles from './ReviewQueueList.module.css';

interface ReviewQueueListProps {
  items: ReviewQueueItem[];
  summary: ContentPipelineSummaryItem[];
  scenarios: Array<{ id: string; slug: string; name: string }>;
  selectedItemId: string | null;
  onSelectItem: (item: ReviewQueueItem) => void;
  filters: {
    entityType: string;
    scenarioId: string;
    status: string;
    publicationMode: string;
  };
  onFilterChange: (filters: {
    entityType: string;
    scenarioId: string;
    status: string;
    publicationMode: string;
  }) => void;
  isLoading?: boolean;
}

function getReviewerBadge(mode?: string | null): { label: string; className: string } {
  if (mode === 'ai_coordinator') {
    return { label: 'Coordinador IA', className: styles.reviewerAiCoordinator };
  }
  if (mode === 'specialist') {
    return { label: 'Especialista', className: styles.reviewerSpecialist };
  }
  if (mode === 'ai_verified') {
    return { label: 'Automático', className: styles.reviewerAutomatic };
  }
  return { label: '—', className: '' };
}

export default function ReviewQueueList({
  items,
  summary,
  scenarios,
  selectedItemId,
  onSelectItem,
  filters,
  onFilterChange,
  isLoading
}: ReviewQueueListProps): React.ReactElement {
  const [displayMode, setDisplayMode] = useState<'table' | 'cards'>('table');

  // Calcular totales del pipeline
  const autoVerifiedCount = summary
    .filter((s) => s.status === 'auto_verified')
    .reduce((acc, curr) => acc + (curr.items || 0), 0);

  const changesRequestedCount = summary
    .filter((s) => s.status === 'changes_requested')
    .reduce((acc, curr) => acc + (curr.items || 0), 0);

  const inReviewCount = summary
    .filter((s) => s.status === 'in_review')
    .reduce((acc, curr) => acc + (curr.items || 0), 0);

  const totalInQueue = autoVerifiedCount + changesRequestedCount + inReviewCount;

  return (
    <div className={styles.container}>
      {/* Barra de resumen */}
      <div className={styles.summaryBar}>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Total Cola</span>
          <span className={styles.summaryValue}>{totalInQueue}</span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Auto-verificadas</span>
          <span className={styles.summaryValue} style={{ color: '#047857' }}>
            {autoVerifiedCount}
          </span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>Cambios pedidos</span>
          <span className={styles.summaryValue} style={{ color: '#b45309' }}>
            {changesRequestedCount}
          </span>
        </div>
        <div className={styles.summaryItem}>
          <span className={styles.summaryLabel}>En revisión</span>
          <span className={styles.summaryValue} style={{ color: '#0284c7' }}>
            {inReviewCount}
          </span>
        </div>
      </div>

      {/* Filtros */}
      <div className={styles.filtersRow}>
        <select
          aria-label="Filtrar por tipo"
          className={styles.filterSelect}
          value={filters.entityType}
          onChange={(e) => onFilterChange({ ...filters, entityType: e.target.value })}
        >
          <option value="all">Todos los tipos</option>
          <option value="questions">Preguntas y Casos</option>
          <option value="trials">Ensayos clínicos</option>
          <option value="route_chapters">Capítulos de ruta</option>
          <option value="flashcards">Flashcards</option>
        </select>

        <select
          aria-label="Filtrar por escenario"
          className={styles.filterSelect}
          value={filters.scenarioId}
          onChange={(e) => onFilterChange({ ...filters, scenarioId: e.target.value })}
        >
          <option value="all">Todos los escenarios</option>
          {scenarios.map((sc) => (
            <option key={sc.id} value={sc.id}>
              {sc.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Filtrar por estado"
          className={styles.filterSelect}
          value={filters.status}
          onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
        >
          <option value="all">Todos los estados</option>
          <option value="auto_verified">Auto-verificadas</option>
          <option value="changes_requested">Cambios pedidos</option>
          <option value="in_review">En revisión</option>
          <option value="published">Publicadas</option>
        </select>

        <select
          aria-label="Filtrar por modo de publicación"
          className={styles.filterSelect}
          value={filters.publicationMode || 'all'}
          onChange={(e) => onFilterChange({ ...filters, publicationMode: e.target.value })}
        >
          <option value="all">Todos los modos de revisión</option>
          <option value="ai_coordinator">Coordinador IA</option>
          <option value="specialist">Especialista</option>
          <option value="ai_verified">Automático</option>
        </select>

        <div className={styles.viewModeToggle} style={{ marginLeft: 'auto' }}>
          <Button
            variant={displayMode === 'table' ? 'primary' : 'secondary'}
            onClick={() => setDisplayMode('table')}
            aria-label="Vista de tabla"
          >
            Tabla
          </Button>
          <Button
            variant={displayMode === 'cards' ? 'primary' : 'secondary'}
            onClick={() => setDisplayMode('cards')}
            aria-label="Vista de tarjetas"
          >
            Tarjetas
          </Button>
        </div>
      </div>

      {/* Contenido: Tabla o Lista de tarjetas */}
      {isLoading ? (
        <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>
          Cargando cola de revisión...
        </div>
      ) : items.length === 0 ? (
        <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>
          No hay piezas en cola con los filtros seleccionados.
        </div>
      ) : displayMode === 'table' ? (
        <table className={styles.queueTable} aria-label="Tabla de cola de revisión">
          <thead>
            <tr>
              <th>Tipo</th>
              <th>Título / Identificador</th>
              <th>Estado</th>
              <th>Revisado por</th>
              <th>Versión</th>
              <th>Checks</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const isSelected = item.id === selectedItemId;
              const blocking = item.blocking_checks || 0;
              const warnings = item.warnings || 0;
              const reviewer = getReviewerBadge(item.publication_mode);

              let statusTone: 'aprobado' | 'revision' | 'disputa' = 'revision';
              if (item.status === 'published' || item.status === 'auto_verified') statusTone = 'aprobado';
              else if (item.status === 'changes_requested' || item.status === 'rejected') statusTone = 'disputa';

              return (
                <tr
                  key={`${item.entity_type}-${item.id}`}
                  className={isSelected ? styles.activeRow : ''}
                  onClick={() => onSelectItem(item)}
                >
                  <td>
                    <span className={styles.entityTypeTag}>{item.entity_label || item.entity_type}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{item.label || 'Sin título'}</td>
                  <td>
                    <StatusChip status={statusTone}>{item.status || 'draft'}</StatusChip>
                  </td>
                  <td>
                    <span className={`${styles.reviewerBadge} ${reviewer.className}`}>
                      {reviewer.label}
                    </span>
                  </td>
                  <td style={{ fontVariantNumeric: 'tabular-nums' }}>v{item.version || 1}</td>
                  <td>
                    <div className={styles.checksBadges}>
                      {blocking > 0 ? (
                        <span className={styles.badgeBlock}>{blocking} block</span>
                      ) : (
                        <span className={styles.badgeClear}>0 block</span>
                      )}
                      {warnings > 0 && <span className={styles.badgeWarn}>{warnings} warn</span>}
                    </div>
                  </td>
                  <td>
                    <Button variant="secondary" onClick={() => onSelectItem(item)}>
                      Revisar
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ) : (
        <div className={styles.queueList}>
          {items.map((item) => {
            const isSelected = item.id === selectedItemId;
            const blocking = item.blocking_checks || 0;
            const warnings = item.warnings || 0;
            const reviewer = getReviewerBadge(item.publication_mode);

            let statusTone: 'aprobado' | 'revision' | 'disputa' = 'revision';
            if (item.status === 'published' || item.status === 'auto_verified') statusTone = 'aprobado';
            else if (item.status === 'changes_requested' || item.status === 'rejected') statusTone = 'disputa';
            else statusTone = 'revision';

            return (
              <button
                type="button"
                key={`${item.entity_type}-${item.id}`}
                className={`${styles.queueItem} ${isSelected ? styles.queueItemActive : ''}`}
                onClick={() => onSelectItem(item)}
              >
                <div className={styles.itemHeader}>
                  <div className={styles.itemMeta}>
                    <span className={styles.entityTypeTag}>{item.entity_label || item.entity_type}</span>
                    <span style={{ fontSize: '11px', color: '#6b7280' }}>v{item.version || 1}</span>
                    <span className={`${styles.reviewerBadge} ${reviewer.className}`}>
                      Revisado por: {reviewer.label}
                    </span>
                  </div>
                  <StatusChip status={statusTone}>{item.status === 'draft_ai' ? 'Pendiente de verificar tras edición' : (item.status || 'draft')}</StatusChip>
                </div>

                <h4 className={styles.itemTitle}>{item.label || 'Sin título'}</h4>

                <div className={styles.itemFooter}>
                  <span>
                    Actualizado: {item.updated_at ? new Date(item.updated_at).toLocaleDateString() : 'N/A'}
                  </span>
                  <div className={styles.checksBadges}>
                    {blocking > 0 ? (
                      <span className={styles.badgeBlock}>{blocking} block</span>
                    ) : (
                      <span className={styles.badgeClear}>0 block</span>
                    )}
                    {warnings > 0 && <span className={styles.badgeWarn}>{warnings} warn</span>}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
