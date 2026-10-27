import React, { useState, useEffect, useCallback } from 'react';
import { Button, StatusChip } from '../../../design-system';
import { adminService, type ContentSourceWithStats } from '../services/adminService';
import styles from './ContentSourcesView.module.css';

interface ContentSourcesViewProps {
  onNotify?: (message: string, tone?: 'neutral' | 'success' | 'alert') => void;
}

export default function ContentSourcesView({ onNotify }: ContentSourcesViewProps): React.ReactElement {
  const [sources, setSources] = useState<ContentSourceWithStats[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterText, setFilterText] = useState('');
  const [selectedScenario, setSelectedScenario] = useState('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadSources = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await adminService.fetchContentSources();
      setSources(data);
    } catch (err: unknown) {
      onNotify?.(`Error cargando fuentes: ${(err as Error).message}`, 'alert');
    } finally {
      setIsLoading(false);
    }
  }, [onNotify]);

  useEffect(() => {
    loadSources();
  }, [loadSources]);

  const handleToggle = async (src: ContentSourceWithStats) => {
    const nextAuth = !src.authorized;
    try {
      setUpdatingId(src.id);
      await adminService.toggleSourceAuthorization(src.id, nextAuth);
      setSources((prev) => prev.map((s) => (s.id === src.id ? { ...s, authorized: nextAuth } : s)));
      onNotify?.(
        `Fuente '${src.name}' ${nextAuth ? 'autorizada con éxito' : 'desautorizada'}.`,
        nextAuth ? 'success' : 'alert'
      );
    } catch (err: unknown) {
      onNotify?.(`Error actualizando autorización: ${(err as Error).message}`, 'alert');
    } finally {
      setUpdatingId(null);
    }
  };

  // Extraer todos los escenarios disponibles entre las fuentes
  const allScenarios = Array.from(
    new Set(sources.flatMap((s) => s.scenarioNames || []))
  ).sort();

  const filtered = sources.filter((s) => {
    const matchesText =
      s.name.toLowerCase().includes(filterText.toLowerCase()) ||
      (s.notes && s.notes.toLowerCase().includes(filterText.toLowerCase())) ||
      (s.version && s.version.toLowerCase().includes(filterText.toLowerCase()));

    const matchesScenario =
      selectedScenario === 'all' ||
      (s.scenarioNames && s.scenarioNames.includes(selectedScenario));

    return matchesText && matchesScenario;
  });

  return (
    <div className={styles.container}>
      <div className={styles.headerCard}>
        <h3 className={styles.title}>Guías Clínicas y Fuentes Autorizadas</h3>
        <p className={styles.subtitle}>
          Conforme a las reglas de seguridad clínica de OncoTrainer, la IA únicamente puede utilizar como
          verdad clínica fuentes marcadas como <strong>autorizadas</strong>. El Director del Producto puede
          habilitar o revocar guías directamente aquí sin tocar código SQL.
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
          <input
            type="search"
            aria-label="Buscar fuente"
            placeholder="Buscar por nombre o nota..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            style={{
              padding: '8px 12px',
              fontSize: '14px',
              border: '1px solid #cbd5e1',
              borderRadius: '2px',
              flex: '1 1 240px',
              maxWidth: '360px'
            }}
          />

          <select
            aria-label="Filtrar por escenario clínico"
            value={selectedScenario}
            onChange={(e) => setSelectedScenario(e.target.value)}
            style={{
              padding: '8px 12px',
              fontSize: '14px',
              border: '1px solid #cbd5e1',
              borderRadius: '2px',
              backgroundColor: '#ffffff'
            }}
          >
            <option value="all">Todos los escenarios ({allScenarios.length})</option>
            {allScenarios.map((sc) => (
              <option key={sc} value={sc}>
                {sc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isLoading ? (
        <div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>
          Cargando fuentes de contenido...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{ padding: '32px', textAlign: 'center', color: '#6b7280' }}>
          No se encontraron fuentes para el criterio seleccionado.
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className={styles.sourcesTable}>
            <thead>
              <tr>
                <th>Fuente / Guía</th>
                <th>Tipo</th>
                <th>Versión</th>
                <th>Piezas asociadas</th>
                <th>Estado</th>
                <th style={{ textAlign: 'right' }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => {
                const isUpdating = updatingId === s.id;
                return (
                  <tr key={s.id}>
                    <td>
                      <div className={styles.sourceName}>{s.name}</div>
                      {s.notes && <div className={styles.sourceMeta}>{s.notes}</div>}
                      {s.scenarioNames && s.scenarioNames.length > 0 && (
                        <div style={{ fontSize: '11px', color: '#1f4e79', marginTop: '2px' }}>
                          Escenarios: {s.scenarioNames.join(', ')}
                        </div>
                      )}
                    </td>
                    <td>
                      <span style={{ textTransform: 'capitalize', color: '#475569' }}>{s.kind}</span>
                    </td>
                    <td>
                      <code>{s.version || 'Vigente'}</code>
                    </td>
                    <td>
                      <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>
                        {s.dependentPiecesCount} piezas
                      </span>
                    </td>
                    <td>
                      <StatusChip status={s.authorized ? 'aprobado' : 'disputa'}>
                        {s.authorized ? 'Autorizada' : 'No autorizada'}
                      </StatusChip>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <Button
                        variant={s.authorized ? 'secondary' : 'primary'}
                        onClick={() => handleToggle(s)}
                        disabled={isUpdating}
                      >
                        {isUpdating ? 'Guardando...' : s.authorized ? 'Desautorizar' : 'Autorizar'}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
