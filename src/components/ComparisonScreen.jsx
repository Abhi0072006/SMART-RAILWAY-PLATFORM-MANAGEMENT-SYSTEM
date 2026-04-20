import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Zap, Layers } from 'lucide-react';

export default function ComparisonScreen({ navigateTo, results }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="glass-panel"
      style={{ padding: '3rem', maxWidth: '900px', margin: '0 auto', width: '100%' }}
    >
      <button 
        className="btn btn-outline" 
        onClick={() => navigateTo('result')} 
        style={{ marginBottom: '2rem', padding: '0.5rem 1rem' }}
      >
        <ArrowLeft size={16} /> Back to Results
      </button>

      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 className="title text-gradient">Algorithm Comparison</h2>
        <p className="subtitle">Understanding the trade-offs between Greedy and Dynamic Programming approaches</p>
        {results?.greedyTime !== undefined && results?.dpTime !== undefined && (
          <div style={{ marginTop: '1.5rem', display: 'inline-block', background: 'var(--glass-bg)', padding: '0.75rem 1.5rem', borderRadius: '20px', border: '1px solid var(--glass-border)', color: 'var(--text-primary)', fontWeight: 600 }}>
             Simulation Result: <span className="text-gradient">
                {results.greedyTime < results.dpTime ? 'Greedy is faster' : 'DP is slower but useful for optimization'}
             </span>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <motion.div
           className="glass-card" 
           style={{ padding: '2rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
             <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                <Zap size={24} color="var(--accent-primary)" />
             </div>
             <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Greedy Algorithm</h3>
          </div>
          
          <ul style={{ listStyle: 'none', padding: 0, color: 'var(--text-secondary)', lineHeight: '1.8' }}>
             <li style={{ marginBottom: '1rem' }}>
                 <strong style={{ color: 'var(--text-primary)' }}>Goal:</strong> Minimize Platform Count
             </li>
             <li style={{ marginBottom: '1rem' }}>
                 <strong style={{ color: 'var(--text-primary)' }}>Mechanism:</strong> Sorts arrivals and departures separately. Iterates through events in chronological order, incrementing platforms when a train arrives before another departs.
             </li>
             <li style={{ marginBottom: '1rem' }}>
                 <strong style={{ color: 'var(--text-primary)' }}>Performance:</strong> <span className="text-gradient">Fast & Optimal</span>. O(N log N) complexity primarily due to sorting.
             </li>
             {results?.greedyTime !== undefined && (
                <li style={{ marginBottom: '1rem', background: 'rgba(59, 130, 246, 0.05)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Execution Time:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{results.greedyTime.toFixed(4)} ms</span>
                </li>
             )}
             <li>
                 <strong style={{ color: 'var(--text-primary)' }}>Drawback:</strong> Only dictates the number of platforms required, but doesn't optimize which train goes to which platform causing potential underutilization.
             </li>
          </ul>
        </motion.div>

        <motion.div
           className="glass-card" 
           style={{ padding: '2rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
             <div style={{ background: 'rgba(139, 92, 246, 0.1)', padding: '0.75rem', borderRadius: '12px' }}>
                <Layers size={24} color="var(--accent-secondary)" />
             </div>
             <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Dynamic Programming</h3>
          </div>
          
          <ul style={{ listStyle: 'none', padding: 0, color: 'var(--text-secondary)', lineHeight: '1.8' }}>
             <li style={{ marginBottom: '1rem' }}>
                 <strong style={{ color: 'var(--text-primary)' }}>Goal:</strong> Maximize Utilization & Minimize Idle Time
             </li>
             <li style={{ marginBottom: '1rem' }}>
                 <strong style={{ color: 'var(--text-primary)' }}>Mechanism:</strong> Evaluates valid pairs of trains that can share a single platform sequentially and chooses pairs that minimize the idle gap recursively.
             </li>
             <li style={{ marginBottom: '1rem' }}>
                 <strong style={{ color: 'var(--text-primary)' }}>Performance:</strong> <span className="text-gradient">Higher Utilization</span>. O(N²) complexity as it evaluates all possible predecessor trains for every incoming train.
             </li>
             {results?.dpTime !== undefined && (
                <li style={{ marginBottom: '1rem', background: 'rgba(139, 92, 246, 0.05)', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                    <strong style={{ color: 'var(--text-primary)' }}>Execution Time:</strong> <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{results.dpTime.toFixed(4)} ms</span>
                </li>
             )}
             <li>
                 <strong style={{ color: 'var(--text-primary)' }}>Drawback:</strong> Slower on huge datasets compared to the Greedy approach, but results in a tighter, more efficient platform rotation schedule.
             </li>
          </ul>
        </motion.div>
      </div>
    </motion.div>
  );
}
