import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import { ThemeProvider } from './lib/theme/ThemeContext';
import { SoundProvider } from './lib/sound/SoundContext';
import { ProtectedRoute } from './features/auth/ProtectedRoute';
import WelcomePage from './features/auth/WelcomePage';
import OnboardingPage from './features/onboarding/OnboardingPage';
import HomePage from './features/home/HomePage';
import LearnPage from './features/learn/LearnPage';
import PracticePage from './features/practice/PracticePage';
import PharmacologyPage from './features/pharmacology/PharmacologyPage';
import ProfilePage from './features/profile/ProfilePage';
import AdminReviewPage from './features/admin/AdminReviewPage';
import DevKitPage from './dev/kit/DevKitPage';

export default function App(): React.ReactElement {
  return (
    <ThemeProvider>
      <SoundProvider>
        <AuthProvider>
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
        </AuthProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}
