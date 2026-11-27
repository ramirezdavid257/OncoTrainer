import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { ThemeProvider } from './lib/theme/ThemeContext';
import { SoundProvider } from './lib/sound/SoundContext';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import { Skeleton } from './design-system';
import WelcomePage from './features/auth/WelcomePage';

const OnboardingPage = lazy(() => import('./features/onboarding/OnboardingPage'));
const HomePage = lazy(() => import('./features/home/HomePage'));
const LearnPage = lazy(() => import('./features/learn/LearnPage'));
const PracticePage = lazy(() => import('./features/practice/PracticePage'));
const PharmacologyPage = lazy(() => import('./features/pharmacology/PharmacologyPage'));
const ProfilePage = lazy(() => import('./features/profile/ProfilePage'));
const AdminReviewPage = lazy(() => import('./features/admin/AdminReviewPage'));
const DevKitPage = lazy(() => import('./dev/kit/DevKitPage'));

function RouteFallback(): React.ReactElement {
  return (
    <div style={{ padding: '24px', maxWidth: '720px', margin: '0 auto' }}>
      <Skeleton variant="card" />
    </div>
  );
}

export default function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <SoundProvider>
        <AuthProvider>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
            {/* Pública */}
            <Route path="/" element={<WelcomePage />} />

            {/* Onboarding */}
            <Route
              path="/onboarding"
              element={
                <ProtectedRoute>
                  <OnboardingPage />
                </ProtectedRoute>
              }
            />

            {/* 5 pestañas principales protegidas */}
            <Route
              path="/inicio"
              element={
                <ProtectedRoute>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/aprender"
              element={
                <ProtectedRoute>
                  <LearnPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/practicar"
              element={
                <ProtectedRoute>
                  <PracticePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/farmacologia"
              element={
                <ProtectedRoute>
                  <PharmacologyPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/perfil"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            {/* Mesa de revisión editorial (solo editores y validadores) */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminReviewPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/ensayos"
              element={
                <ProtectedRoute requireAdmin>
                  <AdminReviewPage initialEntityType="trials" />
                </ProtectedRoute>
              }
            />

            {/* Entorno de desarrollo / Kit del sistema de diseño */}
            <Route path="/dev/kit" element={<DevKitPage />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}
