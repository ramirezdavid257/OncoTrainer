import React from 'react';
import { StatusChip } from '../../../design-system';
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
  };
  onFilterChange: (filters: { entityType: string; scenarioId: string; status: string }) => void;
  isLoading?: boolean;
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
        </select>
      </div>

      {/* Lista de elementos */}
      <div className={styles.queueList}>
        {isLoading ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>
            Cargando cola de revisión...
          </div>
        ) : items.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#6b7280' }}>
            No hay piezas en cola con los filtros seleccionados.
          </div>
        ) : (
          items.map((item) => {
            const isSelected = item.id === selectedItemId;
            const blocking = item.blocking_checks || 0;
            const warnings = item.warnings || 0;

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
          })
        )}
      </div>
    </div>
  );
}
