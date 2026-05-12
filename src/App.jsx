import React from 'react';
import { useAppStore } from './store/useAppStore';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';

function AppContent() {
  const { state } = useAppStore();

  if (!state.isOnboarded) {
    return <Onboarding />;
  }

  return <Dashboard />;
}

function App() {
  return (
    <AppContent />
  );
}

export default App;
