import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Leaf, ArrowRight, DollarSign, Activity } from 'lucide-react';

const Onboarding = () => {
  const { setOnboardingData } = useAppStore();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    cigsPerDay: 10,
    costPerPack: 350,
    cigsInPack: 20,
    reason: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(prev => prev + 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setOnboardingData({
      cigsPerDay: Number(formData.cigsPerDay),
      costPerPack: Number(formData.costPerPack),
      cigsInPack: Number(formData.cigsInPack),
      reasons: [formData.reason]
    });
  };

  return (
    <div className="container" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100vh' }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel"
        style={{ padding: '40px 24px', textAlign: 'center' }}
      >
        <Leaf size={48} className="text-accent" style={{ margin: '0 auto 24px' }} />
        
        {step === 1 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 style={{ marginBottom: '16px', fontSize: '2rem' }}>Ready to Quit?</h1>
            <p className="text-secondary" style={{ marginBottom: '32px' }}>
              Your journey to a healthier, wealthier life starts right now. Let's customize your companion.
            </p>
            <button className="btn-primary pulse-anim" onClick={nextStep} style={{ width: '100%' }}>
              Get Started <ArrowRight size={20} />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Activity size={32} className="text-accent" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ marginBottom: '24px' }}>Your Smoking Habits</h2>
            
            <div style={{ textAlign: 'left', marginBottom: '24px' }}>
              <label>How many cigarettes do you smoke a day?</label>
              <input 
                type="number" 
                name="cigsPerDay" 
                value={formData.cigsPerDay} 
                onChange={handleChange} 
                min="1"
              />
            </div>
            
            <button className="btn-primary" onClick={nextStep} style={{ width: '100%' }}>
              Next <ArrowRight size={20} />
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <DollarSign size={32} className="text-accent" style={{ margin: '0 auto 16px' }} />
            <h2 style={{ marginBottom: '24px' }}>The Financial Cost</h2>
            
            <div style={{ textAlign: 'left', marginBottom: '16px' }}>
              <label>Cost per pack (₹)</label>
              <input 
                type="number" 
                name="costPerPack" 
                value={formData.costPerPack} 
                onChange={handleChange} 
                min="1"
              />
            </div>

            <div style={{ textAlign: 'left', marginBottom: '24px' }}>
              <label>Cigarettes in a pack</label>
              <input 
                type="number" 
                name="cigsInPack" 
                value={formData.cigsInPack} 
                onChange={handleChange} 
                min="1"
              />
            </div>
            
            <button className="btn-primary" onClick={nextStep} style={{ width: '100%' }}>
              Next <ArrowRight size={20} />
            </button>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h2 style={{ marginBottom: '24px' }}>Your "Why"</h2>
            <p className="text-secondary" style={{ marginBottom: '24px' }}>
              When cravings hit, we'll remind you of this.
            </p>
            
            <div style={{ textAlign: 'left', marginBottom: '32px' }}>
              <textarea 
                name="reason"
                rows="3"
                placeholder="E.g., For my kids, to save for a vacation, to breathe easier..."
                value={formData.reason} 
                onChange={handleChange}
              />
            </div>
            
            <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%' }}>
              Start My Journey <Leaf size={20} />
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Onboarding;
