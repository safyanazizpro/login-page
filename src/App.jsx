import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import LoginPage from './pages/LoginPage';
import SignupSelectionPage from './pages/SignupSelectionPage';
import SignupFormPage from './pages/SignupFormPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup-selection" element={<SignupSelectionPage />} />
        <Route path="/signup-form" element={<SignupFormPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
