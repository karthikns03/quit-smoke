import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { differenceInHours } from 'date-fns';
import { Award, Lock, Star } from 'lucide-react';

const BADGES = [
  { id: '1h', title: 'First Steps', hours: 1, icon: <Star /> },
  { id: '24h', title: '1 Day Strong', hours: 24, icon: <Award /> },
  { id: '72h', title: '3 Days Clear', hours: 72, icon: <Award /> },
  { id: '168h', title: '1 Week Winner', hours: 168, icon: <Award /> },
  { id: '336h', title: '2 Weeks Titan', hours: 336, icon: <Award /> },
  { id: '720h', title: '1 Month Legend', hours: 720, icon: <Award /> },
];

const Badges = () => {
  const { state } = useAppStore();
  const [hoursPassed, setHoursPassed] = useState(0);

  useEffect(() => {
    if (!state.quitDate) return;
    const calculateHours = () => {
      setHoursPassed(differenceInHours(new Date(), new Date(state.quitDate)));
    };
    calculateHours();
    const interval = setInterval(calculateHours, 3600000); // update every hour
    return () => clearInterval(interval);
  }, [state.quitDate]);

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        Achievements
      </h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
        {BADGES.map((badge, i) => {
          const isUnlocked = hoursPassed >= badge.hours;
          
          return (
            <motion.div 
              key={badge.id}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel"
              style={{ 
                padding: '16px 8px', 
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                background: isUnlocked ? 'rgba(57, 255, 20, 0.1)' : undefined,
                border: isUnlocked ? '1px solid var(--accent-primary)' : undefined,
                opacity: isUnlocked ? 1 : 0.5
              }}
            >
              <div style={{ 
                background: isUnlocked ? 'var(--accent-primary)' : 'var(--bg-tertiary)',
                color: isUnlocked ? '#000' : 'var(--text-secondary)',
                width: '48px', height: '48px',
                borderRadius: '50%',
                display: 'flex', justifyContent: 'center', alignItems: 'center',
                marginBottom: '12px',
                boxShadow: isUnlocked ? '0 0 15px var(--accent-glow)' : 'none'
              }}>
                {isUnlocked ? badge.icon : <Lock size={20} />}
              </div>
              <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: isUnlocked ? 'var(--text-primary)' : 'var(--text-secondary)', marginBottom: '4px' }}>
                {badge.title}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>
                {badge.hours < 24 ? `${badge.hours}h` : `${badge.hours / 24}d`}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Badges;
