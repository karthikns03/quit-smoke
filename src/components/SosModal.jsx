import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { X, Wind, Droplets, Activity } from 'lucide-react';

const DISTRACTIONS = [
  { icon: <Wind />, text: "Do a 4-4-4-4 box breathing exercise." },
  { icon: <Droplets />, text: "Drink a large glass of ice-cold water." },
  { icon: <Activity />, text: "Do 20 jumping jacks or pushups right now." },
];

const QUOTES = [
  "The urge will pass whether you smoke or not.",
  "You are stronger than a craving that lasts 3 minutes.",
  "Don't trade what you want most for what you want now."
];

const SosModal = ({ onClose }) => {
  const { logCraving } = useAppStore();
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [breathingPhase, setBreathingPhase] = useState('Inhale'); // Inhale, Hold, Exhale, Hold
  const [distraction] = useState(DISTRACTIONS[Math.floor(Math.random() * DISTRACTIONS.length)]);
  const [quote] = useState(QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  useEffect(() => {
    let phaseIndex = 0;
    const phases = ['Breathe In...', 'Hold...', 'Breathe Out...', 'Hold...'];
    
    const breathTimer = setInterval(() => {
      phaseIndex = (phaseIndex + 1) % 4;
      setBreathingPhase(phases[phaseIndex]);
    }, 4000); // 4 seconds per phase
    
    return () => clearInterval(breathTimer);
  }, []);

  const handleSuccess = () => {
    logCraving('Stressed', 'High', 'Unknown');
    onClose();
  };

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(10, 15, 28, 0.95)',
          backdropFilter: 'blur(10px)',
          zIndex: 50,
          display: 'flex',
          flexDirection: 'column',
          padding: '24px',
          overflowY: 'auto'
        }}
      >
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
        >
          <X size={32} />
        </button>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', maxWidth: '500px', margin: '0 auto', width: '100%' }}>
          
          <h2 style={{ fontSize: '2rem', marginBottom: '8px', color: 'var(--danger)' }}>Ride the Wave</h2>
          <p className="text-secondary" style={{ marginBottom: '40px' }}>Most cravings disappear within 3 minutes.</p>

          <div style={{ fontSize: '4rem', fontWeight: '800', fontVariantNumeric: 'tabular-nums', marginBottom: '40px' }}>
            {formatTime(timeLeft)}
          </div>

          {/* Breathing Exercise */}
          <div style={{ marginBottom: '48px', position: 'relative', width: '150px', height: '150px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <motion.div 
              animate={{ 
                scale: breathingPhase.includes('In') ? 1.5 : (breathingPhase.includes('Out') ? 1 : undefined)
              }}
              transition={{ duration: 4, ease: "easeInOut" }}
              style={{
                position: 'absolute',
                width: '100px', height: '100px',
                borderRadius: '50%',
                background: 'var(--accent-glow)',
                border: '2px solid var(--accent-primary)'
              }}
            />
            <div style={{ position: 'relative', zIndex: 2, fontWeight: 'bold' }}>
              {breathingPhase}
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', marginBottom: '16px', color: 'var(--accent-primary)' }}>
              {distraction.icon} <span style={{ fontWeight: 'bold' }}>Quick Action</span>
            </div>
            <p>{distraction.text}</p>
          </div>

          <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: '40px' }}>
            "{quote}"
          </p>

          <button className="btn-primary" onClick={handleSuccess} style={{ width: '100%', padding: '20px' }}>
            I Survived The Craving!
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SosModal;
