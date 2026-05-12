import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Wind, Coffee, Music, Activity } from 'lucide-react';

const WELLNESS_ITEMS = [
  { id: 'breathe', title: 'Box Breathing', icon: <Wind size={24} />, desc: '4 seconds in, hold, out, hold.', action: 'Start' },
  { id: 'water', title: 'Hydrate', icon: <Coffee size={24} />, desc: 'Drink a glass of cold water now.', action: 'Done' },
  { id: 'walk', title: 'Quick Walk', icon: <Activity size={24} />, desc: 'Take a 5-minute walk outside.', action: 'Start' },
  { id: 'music', title: 'Power Song', icon: <Music size={24} />, desc: 'Play your favorite upbeat track.', action: 'Play' },
];

const WellnessToolkit = () => {
  const [activeItem, setActiveItem] = useState(null);
  const [breathingPhase, setBreathingPhase] = useState('Inhale');

  const startBreathing = () => {
    setActiveItem('breathe');
    let phaseIndex = 0;
    const phases = ['Inhale (4s)', 'Hold (4s)', 'Exhale (4s)', 'Hold (4s)'];
    
    setBreathingPhase(phases[0]);
    const breathTimer = setInterval(() => {
      phaseIndex = (phaseIndex + 1) % 4;
      setBreathingPhase(phases[phaseIndex]);
    }, 4000);
    
    // Auto stop after 2 minutes
    setTimeout(() => {
      clearInterval(breathTimer);
      setActiveItem(null);
    }, 120000);
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Heart size={20} className="text-accent" /> Wellness Toolkit
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        {WELLNESS_ITEMS.map((item, i) => (
          <motion.div 
            key={item.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel"
            style={{ padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
          >
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.05)', 
              color: 'var(--accent-primary)',
              width: '48px', height: '48px',
              borderRadius: '50%',
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              marginBottom: '12px'
            }}>
              {item.icon}
            </div>
            <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{item.title}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px', flex: 1 }}>{item.desc}</div>
            
            {activeItem === item.id && item.id === 'breathe' ? (
              <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold', padding: '8px 0' }}>
                {breathingPhase}
              </div>
            ) : (
              <button 
                className="btn-secondary" 
                style={{ width: '100%', padding: '8px', fontSize: '0.9rem' }}
                onClick={() => {
                  if (item.id === 'breathe') startBreathing();
                  else alert(`${item.title} logged! Great job staying active.`);
                }}
              >
                {item.action}
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default WellnessToolkit;
