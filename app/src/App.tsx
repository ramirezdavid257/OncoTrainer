import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './features/auth/AuthContext';
import WelcomePage from './features/auth/WelcomePage';
import DevKitPage from './dev/kit/DevKitPage';

export default function App(): React.ReactElement {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/dev/kit" element={<DevKitPage />} />
      </Routes>
    </AuthProvider>
  );
}
