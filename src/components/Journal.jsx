import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { BookOpen, Frown, Meh, Smile, Angry, PlusCircle } from 'lucide-react';

const MOODS = [
  { id: 'angry', icon: <Angry size={24} />, label: 'Angry', color: '#ff4757' },
  { id: 'stressed', icon: <Frown size={24} />, label: 'Stressed', color: '#ffa502' },
  { id: 'bored', icon: <Meh size={24} />, label: 'Bored', color: '#7bed9f' },
  { id: 'happy', icon: <Smile size={24} />, label: 'Happy', color: '#39ff14' },
];

const TRIGGERS = ['After Meal', 'Waking Up', 'Socializing', 'Drinking Alcohol', 'Work Stress', 'Driving', 'Other'];

const Journal = () => {
  const { state, logCraving } = useAppStore();
  const [isOpen, setIsOpen] = useState(false);
  const [mood, setMood] = useState('');
  const [trigger, setTrigger] = useState('');
  const [intensity, setIntensity] = useState(5);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!mood || !trigger) return;
    
    logCraving(mood, intensity, trigger);
    setIsOpen(false);
    setMood('');
    setTrigger('');
    setIntensity(5);
  };

  return (
    <div style={{ marginBottom: '40px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h2 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={20} className="text-accent" /> Craving Journal
        </h2>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', fontWeight: 'bold' }}
        >
          <PlusCircle size={16} /> Log Entry
        </button>
      </div>

      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass-panel"
          style={{ padding: '20px', marginBottom: '24px' }}
        >
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label>How are you feeling?</label>
              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                {MOODS.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMood(m.label)}
                    style={{
                      flex: 1, padding: '12px 8px', borderRadius: '12px',
                      background: mood === m.label ? 'rgba(255,255,255,0.1)' : 'transparent',
                      border: `1px solid ${mood === m.label ? m.color : 'rgba(255,255,255,0.1)'}`,
                      color: mood === m.label ? m.color : 'var(--text-secondary)',
                      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
                      cursor: 'pointer', transition: 'all 0.2s'
                    }}
                  >
                    {m.icon}
                    <span style={{ fontSize: '0.7rem' }}>{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label>What triggered the craving?</label>
              <select value={trigger} onChange={(e) => setTrigger(e.target.value)} required>
                <option value="" disabled>Select a trigger</option>
                {TRIGGERS.map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label>Intensity (1-10): {intensity}</label>
              <input 
                type="range" 
                min="1" max="10" 
                value={intensity} 
                onChange={(e) => setIntensity(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-primary)' }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%' }}>Save Log</button>
          </form>
        </motion.div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {state.journal.length === 0 ? (
          <div className="glass-panel" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No cravings logged yet. Keep it up!
          </div>
        ) : (
          [...state.journal].reverse().slice(0, 5).map(log => (
            <div key={log.id} className="glass-panel" style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>{log.trigger}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {new Date(log.date).toLocaleDateString()} at {new Date(log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ color: MOODS.find(m => m.label === log.mood)?.color || 'var(--text-primary)' }}>
                  {log.mood}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Intensity: {log.intensity}/10
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Journal;
