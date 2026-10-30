import React, { useState, useEffect } from 'react';
import { Button } from '../../../design-system';
import type { TrialDetail } from '../services/adminService';

interface TrialEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  trial: TrialDetail | null;
  onSave: (
    id: string,
    payload: {
      acronym?: string;
      title?: string;
      citation?: string;
      year?: number;
      doi?: string;
      pmid?: string;
      population?: string;
      design?: string;
      primary_endpoint?: string;
      hr?: number | null;
      ci_low?: number | null;
      ci_high?: number | null;
      ci_level?: number;
      p_value?: string;
      key_results?: string;
      practice_change?: string;
      doi_verified?: boolean;
    }
  ) => Promise<void>;
  isSaving?: boolean;
}

export default function TrialEditModal({
  isOpen,
  onClose,
  trial,
  onSave,
  isSaving
}: TrialEditModalProps): React.ReactElement | null {
  const [acronym, setAcronym] = useState(trial?.acronym || '');
  const [title, setTitle] = useState(trial?.title || '');
  const [citation, setCitation] = useState(trial?.citation || '');
  const [year, setYear] = useState(trial?.year || new Date().getFullYear());
  const [doi, setDoi] = useState(trial?.doi || '');
  const [pmid, setPmid] = useState(trial?.pmid || '');
  const [population, setPopulation] = useState(trial?.population || '');
  const [design, setDesign] = useState(trial?.design || '');
  const [primaryEndpoint, setPrimaryEndpoint] = useState(trial?.primary_endpoint || '');
  const [hr, setHr] = useState<string>(trial?.hr !== null && trial?.hr !== undefined ? String(trial.hr) : '');
  const [ciLow, setCiLow] = useState<string>(trial?.ci_low !== null && trial?.ci_low !== undefined ? String(trial.ci_low) : '');
  const [ciHigh, setCiHigh] = useState<string>(trial?.ci_high !== null && trial?.ci_high !== undefined ? String(trial.ci_high) : '');
  const [ciLevel, setCiLevel] = useState<number>(trial?.ci_level || 95);
  const [pValue, setPValue] = useState(trial?.p_value || '');
  const [keyResults, setKeyResults] = useState(trial?.key_results || '');
  const [practiceChange, setPracticeChange] = useState(trial?.practice_change || '');

  useEffect(() => {
    if (trial) {
      setAcronym(trial.acronym || '');
      setTitle(trial.title || '');
      setCitation(trial.citation || '');
      setYear(trial.year || new Date().getFullYear());
      setDoi(trial.doi || '');
      setPmid(trial.pmid || '');
      setPopulation(trial.population || '');
      setDesign(trial.design || '');
      setPrimaryEndpoint(trial.primary_endpoint || '');
      setHr(trial.hr !== null && trial.hr !== undefined ? String(trial.hr) : '');
      setCiLow(trial.ci_low !== null && trial.ci_low !== undefined ? String(trial.ci_low) : '');
      setCiHigh(trial.ci_high !== null && trial.ci_high !== undefined ? String(trial.ci_high) : '');
      setCiLevel(trial.ci_level || 95);
      setPValue(trial.p_value || '');
      setKeyResults(trial.key_results || '');
      setPracticeChange(trial.practice_change || '');
    }
  }, [trial]);

  if (!isOpen || !trial) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(trial.id, {
      acronym,
      title,
      citation,
      year: Number(year),
      doi,
      pmid: pmid || undefined,
      population,
      design,
      primary_endpoint: primaryEndpoint,
      hr: hr ? parseFloat(hr) : null,
      ci_low: ciLow ? parseFloat(ciLow) : null,
      ci_high: ciHigh ? parseFloat(ciHigh) : null,
      ci_level: ciLevel ? Number(ciLevel) : 95,
      p_value: pValue || undefined,
      key_results: keyResults,
      practice_change: practiceChange
    });
    onClose();
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px',
    border: '1px solid #cbd5e1',
    borderRadius: '2px',
    fontSize: '14px',
    fontFamily: 'inherit',
    boxSizing: 'border-box'
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    marginBottom: '4px',
    color: '#334155'
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-edit-title"
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
        padding: '16px',
        overflowY: 'auto'
      }}
    >
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '2px',
          padding: '24px',
          width: '100%',
          maxWidth: '760px',
          maxHeight: '90vh',
          overflowY: 'auto',
          border: '1px solid #cbd5e1'
        }}
      >
        <h3 id="trial-edit-title" style={{ margin: '0 0 16px 0', fontSize: '18px', color: '#0f172a' }}>
          Corregir Campos del Ensayo Clínico ({trial.acronym})
        </h3>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Identificación */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Acrónimo:</label>
              <input
                type="text"
                value={acronym}
                onChange={(e) => setAcronym(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>Título del Ensayo:</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
          </div>

          {/* Revista, año, DOI y PMID */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Revista / Cita bibliográfica:</label>
              <input
                type="text"
                value={citation}
                onChange={(e) => setCitation(e.target.value)}
                placeholder="Ej. N Engl J Med. 2019;380(7):617-628."
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Año:</label>
              <input
                type="number"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                style={inputStyle}
                required
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>DOI:</label>
              <input
                type="text"
                value={doi}
                onChange={(e) => setDoi(e.target.value)}
                style={inputStyle}
                required
              />
            </div>
            <div>
              <label style={labelStyle}>PMID (PubMed ID):</label>
              <input
                type="text"
                value={pmid}
                onChange={(e) => setPmid(e.target.value)}
                placeholder="Ej. 30516102"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Población y diseño */}
          <div>
            <label style={labelStyle}>Población:</label>
            <textarea
              rows={2}
              value={population}
              onChange={(e) => setPopulation(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Objetivo Primario:</label>
              <input
                type="text"
                value={primaryEndpoint}
                onChange={(e) => setPrimaryEndpoint(e.target.value)}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Diseño y Seguimiento:</label>
              <input
                type="text"
                value={design}
                onChange={(e) => setDesign(e.target.value)}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Estadísticas: HR, IC, ci_level, p-value */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr 1fr', gap: '8px' }}>
            <div>
              <label style={labelStyle}>Hazard Ratio (HR):</label>
              <input
                type="text"
                value={hr}
                onChange={(e) => setHr(e.target.value)}
                placeholder="0.50"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>IC Inferior:</label>
              <input
                type="text"
                value={ciLow}
                onChange={(e) => setCiLow(e.target.value)}
                placeholder="0.39"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>IC Superior:</label>
              <input
                type="text"
                value={ciHigh}
                onChange={(e) => setCiHigh(e.target.value)}
                placeholder="0.64"
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Nivel IC %:</label>
              <input
                type="number"
                min={80}
                max={99}
                value={ciLevel}
                onChange={(e) => setCiLevel(Number(e.target.value))}
                style={inputStyle}
              />
            </div>
            <div>
              <label style={labelStyle}>Valor p:</label>
              <input
                type="text"
                value={pValue}
                onChange={(e) => setPValue(e.target.value)}
                placeholder="< 0.001"
                style={inputStyle}
              />
            </div>
          </div>

          {/* Resultados clave y cambio de práctica */}
          <div>
            <label style={labelStyle}>Resultados Clave:</label>
            <textarea
              rows={3}
              value={keyResults}
              onChange={(e) => setKeyResults(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div>
            <label style={labelStyle}>Cambio de Práctica:</label>
            <textarea
              rows={2}
              value={practiceChange}
              onChange={(e) => setPracticeChange(e.target.value)}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
            <Button variant="secondary" onClick={onClose} disabled={isSaving} type="button">
              Cancelar
            </Button>
            <Button variant="primary" type="submit" disabled={isSaving}>
              {isSaving ? 'Guardando...' : 'Guardar corrección'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
