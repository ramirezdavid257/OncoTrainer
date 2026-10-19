import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { AppShell, Skeleton } from '../../design-system';

interface ProtectedRouteProps {
  children: React.ReactElement;
  requireAdmin?: boolean;
}

export function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps): React.ReactElement {
  const { user, profile, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <AppShell>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px 0' }}>
          <Skeleton variant="text" width="60%" height="28px" />
          <Skeleton variant="text" width="90%" />
          <Skeleton variant="text" width="75%" />
          <Skeleton variant="card" height="120px" />
        </div>
      </AppShell>
    );
  }

  // Si no está autenticado, redirigir a bienvenida
  if (!user) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Si está autenticado pero no ha completado el onboarding
  if (profile && !profile.onboarding_done && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }

  // Si la ruta requiere rol administrativo (editor o validador)
  if (requireAdmin) {
    const isEditorOrValidator = profile?.role === 'editor' || profile?.role === 'validator';
    if (!isEditorOrValidator) {
      return <Navigate to="/inicio" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;
