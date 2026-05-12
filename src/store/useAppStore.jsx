import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Try to load from local storage
  const loadState = () => {
    try {
      const storedState = localStorage.getItem('quitSmokeState');
      if (storedState) {
        return JSON.parse(storedState);
      }
    } catch (e) {
      console.error("Failed to load state", e);
    }
    return null;
  };

  const initialState = loadState() || {
    isOnboarded: false,
    quitDate: null,
    cigsPerDay: 0,
    costPerPack: 0,
    cigsInPack: 20, // default
    currency: '₹',
    reasons: [],
    cravingsResisted: 0,
    badges: [],
    journal: [],
  };

  const [state, setState] = useState(initialState);

  // Save to local storage whenever state changes
  useEffect(() => {
    localStorage.setItem('quitSmokeState', JSON.stringify(state));
  }, [state]);

  const setOnboardingData = (data) => {
    setState(prev => ({
      ...prev,
      ...data,
      isOnboarded: true,
      quitDate: new Date().toISOString() // Set current time as quit date
    }));
  };

  const resetApp = () => {
    setState({
      isOnboarded: false,
      quitDate: null,
      cigsPerDay: 0,
      costPerPack: 0,
      cigsInPack: 20,
      currency: '₹',
      reasons: [],
      cravingsResisted: 0,
      badges: [],
      journal: [],
    });
  };

  const logCraving = (mood, intensity, trigger) => {
    const newLog = {
      id: Date.now(),
      date: new Date().toISOString(),
      mood,
      intensity,
      trigger
    };
    setState(prev => ({
      ...prev,
      journal: [...prev.journal, newLog],
      cravingsResisted: prev.cravingsResisted + 1
    }));
  };

  return (
    <AppContext.Provider value={{ state, setOnboardingData, resetApp, logCraving }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppStore = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppStore must be used within an AppProvider');
  }
  return context;
};
