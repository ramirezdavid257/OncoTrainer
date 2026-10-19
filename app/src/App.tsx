import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import DevKitPage from './dev/kit/DevKitPage';

export default function App(): React.ReactElement {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <div style={{ padding: '24px', fontFamily: 'var(--font-sans)' }}>
            <h1 style={{ fontSize: '28px', fontWeight: 600, color: 'var(--ink-primary)', margin: '0 0 8px 0' }}>
              OncoTrainer
            </h1>
            <p style={{ fontSize: '15px', color: 'var(--ink-secondary)', margin: '0 0 16px 0' }}>
              Plataforma de formación clínica en oncología médica
            </p>
            <Link
              to="/dev/kit"
              style={{
                display: 'inline-block',
                padding: '8px 16px',
                backgroundColor: 'var(--brand)',
                color: 'var(--surface-white)',
                textDecoration: 'none',
                borderRadius: 'var(--radius-micro)',
                fontSize: '14px',
                fontWeight: 600
              }}
            >
              Abrir Sistema de Diseño (/dev/kit)
            </Link>
          </div>
        }
      />
      <Route path="/dev/kit" element={<DevKitPage />} />
    </Routes>
  );
}
