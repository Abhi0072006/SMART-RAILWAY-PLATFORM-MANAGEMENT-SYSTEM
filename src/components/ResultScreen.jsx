import React from 'react';
import { motion } from 'framer-motion';
import { TrainTrack, Activity, BarChart2, GitCompare, ArrowLeft } from 'lucide-react';

export default function ResultScreen({ results, navigateTo }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-panel"
      style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}
    >
      <button 
        className="btn btn-outline" 
        onClick={() => navigateTo('input')} 
        style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}
      >
        <ArrowLeft size={16} /> Back to Input
      </button>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="title text-gradient">Simulation Results</h2>
        <p className="subtitle">Algorithms have computed the optimal schedule parameters.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
        <motion.div
           className="glass-card" 
           style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Activity size={32} color="var(--accent-primary)" />
          </div>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Platforms Needed</h3>
          <div style={{ fontSize: '4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {results.maxPlatforms}
          </div>
          <p style={{ marginTop: '0.5rem', color: 'var(--success)' }}>Calculated using Greedy Algorithm</p>
        </motion.div>

        <motion.div
           whileHover={{ scale: 1.05 }}
           className="glass-card" 
           style={{ padding: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
        >
          <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Activity size={32} color="var(--accent-secondary)" />
          </div>
          <h3 style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Minimum Idle Time</h3>
          <div style={{ fontSize: '4rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {results.minIdleTime} <span style={{fontSize: '1rem', color: 'var(--text-secondary)'}}>min</span>
          </div>
          <p style={{ marginTop: '0.5rem', color: 'var(--success)' }}>Optimized using Dynamic Programming</p>
        </motion.div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <button className="btn btn-primary" onClick={() => navigateTo('timeline')} style={{ padding: '1rem 2rem' }}>
          <BarChart2 size={20} /> View Timeline
        </button>
        <button className="btn btn-secondary" onClick={() => navigateTo('compare')} style={{ padding: '1rem 2rem' }}>
          <GitCompare size={20} /> Compare Algorithms
        </button>
      </div>
    </motion.div>
  );
}
