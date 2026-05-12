import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { differenceInMinutes, differenceInHours, differenceInDays } from 'date-fns';
import { CheckCircle2, Circle } from 'lucide-react';

const MILESTONES = [
  { time: 20, unit: 'minutes', title: 'Heart Rate Drops', desc: 'Your heart rate and blood pressure drop to normal levels.', targetMinutes: 20 },
  { time: 8, unit: 'hours', title: 'Oxygen Recovers', desc: 'Carbon monoxide levels in blood drop. Oxygen levels return to normal.', targetMinutes: 8 * 60 },
  { time: 24, unit: 'hours', title: 'Heart Risk Drops', desc: 'Your risk of a heart attack begins to decrease.', targetMinutes: 24 * 60 },
  { time: 48, unit: 'hours', title: 'Taste & Smell', desc: 'Nerve endings begin to heal. Sense of smell and taste improve.', targetMinutes: 48 * 60 },
  { time: 72, unit: 'hours', title: 'Breathing Easier', desc: 'Bronchial tubes relax. Energy levels increase.', targetMinutes: 72 * 60 },
  { time: 14, unit: 'days', title: 'Circulation Improves', desc: 'Blood circulation and lung function begin to improve.', targetMinutes: 14 * 24 * 60 },
];

const BodyHealing = () => {
  const { state } = useAppStore();
  const [minutesPassed, setMinutesPassed] = useState(0);

  useEffect(() => {
    if (!state.quitDate) return;
    const calculateTime = () => {
      setMinutesPassed(differenceInMinutes(new Date(), new Date(state.quitDate)));
    };
    calculateTime();
    const interval = setInterval(calculateTime, 60000); // update every minute
    return () => clearInterval(interval);
  }, [state.quitDate]);

  return (
    <div style={{ marginBottom: '40px' }}>
      <h2 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        Body Healing Timeline
      </h2>
      
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ position: 'relative' }}>
          {/* Timeline Line */}
          <div style={{ 
            position: 'absolute', top: '0', bottom: '0', left: '11px', 
            width: '2px', background: 'rgba(255, 255, 255, 0.1)', zIndex: 0 
          }} />

          <div style={{ 
            position: 'absolute', top: '0', left: '11px', 
            width: '2px', background: 'var(--accent-primary)', zIndex: 1,
            height: `${Math.min(100, (minutesPassed / MILESTONES[MILESTONES.length - 1].targetMinutes) * 100)}%`,
            transition: 'height 1s ease-out'
          }} />

          {MILESTONES.map((m, i) => {
            const isCompleted = minutesPassed >= m.targetMinutes;
            const isNext = !isCompleted && (i === 0 || minutesPassed >= MILESTONES[i-1].targetMinutes);
            
            return (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.1 }}
                style={{ 
                  display: 'flex', gap: '16px', position: 'relative', zIndex: 2, 
                  marginBottom: i === MILESTONES.length - 1 ? 0 : '32px',
                  opacity: isCompleted || isNext ? 1 : 0.5
                }}
              >
                <div style={{ background: 'var(--bg-secondary)', borderRadius: '50%' }}>
                  {isCompleted ? (
                    <CheckCircle2 size={24} className="text-accent" style={{ background: 'var(--bg-secondary)', borderRadius: '50%' }} />
                  ) : (
                    <Circle size={24} color={isNext ? "var(--accent-primary)" : "var(--text-secondary)"} style={{ background: 'var(--bg-secondary)', borderRadius: '50%' }} />
                  )}
                </div>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                    <div style={{ fontWeight: 'bold', color: isCompleted ? 'var(--text-primary)' : (isNext ? 'var(--accent-primary)' : 'var(--text-secondary)') }}>
                      {m.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {m.time} {m.unit}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    {m.desc}
                  </div>
                  
                  {isNext && (
                    <div style={{ marginTop: '8px', background: 'rgba(255, 255, 255, 0.05)', borderRadius: 'var(--radius-full)', height: '6px', overflow: 'hidden' }}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (minutesPassed / m.targetMinutes) * 100)}%` }}
                        style={{ background: 'var(--accent-primary)', height: '100%', borderRadius: 'var(--radius-full)' }}
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BodyHealing;
