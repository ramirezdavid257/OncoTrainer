import React, { useState, useEffect } from 'react';
import { Button } from '../../../design-system';
import type { QuestionDetail } from '../services/adminService';

interface PieceEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  question: QuestionDetail | null;
  onSave: (
    id: string,
    payload: { stem: string; rationale: string; guideline_ref?: string },
    options: Array<{ letter: string; body: string; hint?: string; is_correct?: boolean; explanation?: string }>
  ) => Promise<void>;
  isSaving?: boolean;
}

export default function PieceEditModal({
  isOpen,
  onClose,
  question,
  onSave,
  isSaving
}: PieceEditModalProps): React.ReactElement | null {
  const [stem, setStem] = useState(question?.stem || '');
  const [rationale, setRationale] = useState(question?.rationale || '');
  const [guidelineRef, setGuidelineRef] = useState(question?.guideline_ref || '');
  const [options, setOptions] = useState(question?.question_options || []);

  useEffect(() => {
    if (question) {
      setStem(question.stem || '');
      setRationale(question.rationale || '');
      setGuidelineRef(question.guideline_ref || '');
      setOptions(question.question_options || []);
    }
  }, [question]);

  if (!isOpen || !question) return null;

  const handleOptionChange = (idx: number, field: 'body' | 'explanation', value: string) => {
    const updated = [...options];
    updated[idx] = { ...updated[idx], [field]: value };
    setOptions(updated);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(
      question.id,
      {
        stem,
        rationale,
        guideline_ref: guidelineRef || undefined
      },
      options.map((o) => ({
        letter: o.letter,
        body: o.body,
        hint: o.hint || undefined,
        is_correct: o.is_correct,
        explanation: o.explanation
      }))
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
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
          borderRadius: '4px',
          padding: '24px',
          width: '100%',
          maxWidth: '720px',
          maxHeight: '90vh',
          overflowY: 'auto',
          border: '1px solid #cbd5e1'
        }}
      >
        <h3 style={{ margin: '0 0 16px 0', fontSize: '18px' }}>Edición en Línea de Pregunta Clínica</h3>

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
              Enunciado / Stem:
            </label>
            <textarea
              rows={3}
              value={stem}
              onChange={(e) => setStem(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                fontSize: '14px',
                border: '1px solid #cbd5e1',
                borderRadius: '2px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <span style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '8px' }}>
              Opciones A–E:
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {options.map((opt, idx) => (
                <div
                  key={opt.letter}
                  style={{
                    padding: '8px',
                    border: '1px solid #e2e8f0',
                    borderRadius: '2px',
                    backgroundColor: opt.is_correct ? '#f0fdf4' : '#ffffff'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <strong>{opt.letter} {opt.is_correct ? '(Correcta)' : ''}:</strong>
                    <input
                      type="text"
                      value={opt.body}
                      onChange={(e) => handleOptionChange(idx, 'body', e.target.value)}
                      style={{
                        flex: 1,
                        padding: '6px',
                        fontSize: '13px',
                        border: '1px solid #cbd5e1',
                        borderRadius: '2px'
                      }}
                    />
                  </div>
                  <input
                    type="text"
                    value={opt.explanation}
                    onChange={(e) => handleOptionChange(idx, 'explanation', e.target.value)}
                    placeholder="Justificación de la opción"
                    style={{
                      width: '100%',
                      padding: '4px 6px',
                      fontSize: '12px',
                      color: '#475569',
                      border: '1px solid #e2e8f0',
                      borderRadius: '2px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
              Justificación Global / Rationale:
            </label>
            <textarea
              rows={3}
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                fontSize: '13px',
                border: '1px solid #cbd5e1',
                borderRadius: '2px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>
              Guía de referencia:
            </label>
            <input
              type="text"
              value={guidelineRef}
              onChange={(e) => setGuidelineRef(e.target.value)}
              style={{
                width: '100%',
                padding: '6px 8px',
                fontSize: '13px',
                border: '1px solid #cbd5e1',
                borderRadius: '2px',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <Button variant="secondary" onClick={onClose} disabled={isSaving}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary" disabled={isSaving}>
              {isSaving ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
