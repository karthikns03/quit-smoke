import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { differenceInSeconds, differenceInMinutes, differenceInHours, differenceInDays } from 'date-fns';
import { Wallet, CigaretteOff, HeartPulse, AlertCircle } from 'lucide-react';
import SosModal from './SosModal';
import BodyHealing from './BodyHealing';
import Badges from './Badges';
import Journal from './Journal';
import WellnessToolkit from './WellnessToolkit';

const Dashboard = () => {
  const { state } = useAppStore();
  const [timePassed, setTimePassed] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isSosOpen, setIsSosOpen] = useState(false);

  useEffect(() => {
    if (!state.quitDate) return;

    const quitDate = new Date(state.quitDate);
    
    const updateTimer = () => {
      const now = new Date();
      const totalSeconds = differenceInSeconds(now, quitDate);
      
      const days = Math.floor(totalSeconds / (3600 * 24));
      const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setTimePassed({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [state.quitDate]);

  // Calculate metrics
  const totalHours = differenceInHours(new Date(), new Date(state.quitDate));
  const totalDays = differenceInDays(new Date(), new Date(state.quitDate)) || (totalHours / 24);
  
  const cigsAvoided = Math.floor(state.cigsPerDay * totalDays);
  const costPerCig = state.costPerPack / state.cigsInPack;
  const moneySaved = Math.floor(cigsAvoided * costPerCig);

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '100px' }}>
      <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '4px' }}>Smoke Free</h1>
          <p className="text-secondary" style={{ fontSize: '0.9rem' }}>Stay strong. You got this.</p>
        </div>
        <div style={{ background: 'var(--bg-tertiary)', padding: '8px 12px', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <HeartPulse size={16} className="text-accent" />
          <span style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{state.cravingsResisted} Resisted</span>
        </div>
      </header>

      {/* Main Timer */}
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel"
        style={{ padding: '32px 20px', textAlign: 'center', marginBottom: '24px' }}
      >
        <div className="text-secondary" style={{ marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem' }}>Time Smoke Free</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
          <TimeBlock value={timePassed.days} label="Days" />
          <TimeBlock value={timePassed.hours} label="Hours" />
          <TimeBlock value={timePassed.minutes} label="Mins" />
          <TimeBlock value={timePassed.seconds} label="Secs" />
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '32px' }}>
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-panel"
          style={{ padding: '20px' }}
        >
          <Wallet size={24} className="text-accent" style={{ marginBottom: '12px' }} />
          <div className="text-secondary" style={{ fontSize: '0.8rem', marginBottom: '4px' }}>Money Saved</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{state.currency}{moneySaved}</div>
        </motion.div>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="glass-panel"
          style={{ padding: '20px' }}
        >
          <CigaretteOff size={24} className="text-accent" style={{ marginBottom: '12px' }} />
          <div className="text-secondary" style={{ fontSize: '0.8rem', marginBottom: '4px' }}>Cigarettes Avoided</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{cigsAvoided}</div>
        </motion.div>
      </div>

      {/* Motivation */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="glass-panel"
        style={{ padding: '20px', marginBottom: '32px', borderLeft: '4px solid var(--accent-primary)' }}
      >
        <div className="text-secondary" style={{ fontSize: '0.8rem', marginBottom: '8px', textTransform: 'uppercase' }}>Your Why</div>
        <div style={{ fontSize: '1.1rem', fontStyle: 'italic' }}>
          "{state.reasons[0] || 'To live a healthier, longer life.'}"
        </div>
      </motion.div>

      {/* Badges */}
      <Badges />

      {/* Wellness Toolkit */}
      <WellnessToolkit />

      {/* Journal */}
      <Journal />

      {/* Body Healing */}
      <BodyHealing />

      {/* SOS Button */}
      <div style={{ position: 'fixed', bottom: '30px', left: '0', right: '0', display: 'flex', justifyContent: 'center', zIndex: 10 }}>
        <button 
          className="btn-danger pulse-danger-anim"
          onClick={() => setIsSosOpen(true)}
          style={{ padding: '16px 40px', fontSize: '1.2rem', display: 'flex', gap: '12px' }}
        >
          <AlertCircle /> CRAVING SOS
        </button>
      </div>

      {isSosOpen && <SosModal onClose={() => setIsSosOpen(false)} />}
    </div>
  );
};

const TimeBlock = ({ value, label }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <div style={{ 
      fontSize: '2.5rem', 
      fontWeight: '800',
      lineHeight: '1',
      fontVariantNumeric: 'tabular-nums',
      color: 'var(--text-primary)'
    }}>
      {value.toString().padStart(2, '0')}
    </div>
    <div className="text-secondary" style={{ fontSize: '0.8rem', marginTop: '4px' }}>
      {label}
    </div>
  </div>
);

export default Dashboard;
