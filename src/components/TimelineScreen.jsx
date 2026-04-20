import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { formatTime } from '../utils/algorithms';

export default function TimelineScreen({ trains, navigateTo, embedded = false }) {
  
  const platformsMap = useMemo(() => {
    const map = {};
    trains.forEach(t => {
       const p = t.platform_number.toString();
       if (!map[p]) map[p] = [];
       map[p].push(t);
    });
    // Sort logically
    Object.keys(map).forEach(p => {
       map[p].sort((a,b) => a.arrival_minutes - b.arrival_minutes);
    });
    return map;
  }, [trains]);
  
  const platformKeys = Object.keys(platformsMap).sort((a,b) => parseInt(a) - parseInt(b));

  const { minArr, maxDep } = useMemo(() => {
    if (trains.length === 0) return { minArr: 0, maxDep: 100 };
    let min = Infinity;
    let max = -Infinity;
    trains.forEach(t => {
      if (t.arrival_minutes < min) min = t.arrival_minutes;
      if (t.departure_minutes > max) max = t.departure_minutes;
    });
    // Add 60 mins padding
    return { minArr: Math.max(0, min - 60), maxDep: max + 60 };
  }, [trains]);

  const totalDuration = maxDep - minArr;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-panel"
      style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', width: '100%', minHeight: '600px' }}
    >
      {!embedded && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <div>
            <h2 className="title text-gradient" style={{ marginBottom: '0.5rem' }}>Timeline Visualization</h2>
            <p className="subtitle">Platform Grouped View</p>
          </div>
          <button className="btn btn-outline" onClick={() => navigateTo('result')}>
            <ArrowLeft size={16} /> Back
          </button>
        </div>
      )}

      {/* Advanced UI: Grouped List View First */}
      <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
         <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-primary)' }}>Sequential List (By Platform)</h3>
         {platformKeys.map(p => (
            <div key={`list-${p}`} style={{ marginBottom: '1rem' }}>
               <div style={{ fontWeight: '600', marginBottom: '0.5rem', display: 'inline-block', background: 'var(--glass-bg)', padding: '0.25rem 0.5rem', borderRadius: '4px' }}>
                  Platform P{p}:
               </div>
               <div style={{ paddingLeft: '1rem', color: 'var(--text-secondary)' }}>
                  {platformsMap[p].map((t, idx) => (
                    <span key={idx} style={{ display: 'inline-block', marginRight: '1rem', background: 'rgba(0,0,0,0.05)', padding: '0.25rem 0.75rem', borderRadius: '16px' }}>
                       [{t.train_id}: {t.arrival_time} {t.arrival_period} → {t.departure_time} {t.departure_period}]
                    </span>
                  ))}
               </div>
            </div>
         ))}
      </div>

      {/* Timeline Gantt Chart */}
      <div className="glass-card" style={{ padding: '2rem', position: 'relative' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent-secondary)' }}>Visual Gantt Chart</h3>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', marginBottom: '1rem', paddingLeft: '100px' }}>
            <span>{formatTime(minArr)}</span>
            <span>{formatTime(minArr + totalDuration/2)}</span>
            <span>{formatTime(maxDep)}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {platformKeys.map((p, pIdx) => (
            <div key={pIdx} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '100px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                Platform P{p}
              </div>
              <div style={{ flex: 1, height: '60px', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', position: 'relative', overflow: 'hidden' }}>
                 {platformsMap[p].map((train, tIdx) => {
                   const leftPercent = ((train.arrival_minutes - minArr) / totalDuration) * 100;
                   const widthPercent = ((train.departure_minutes - train.arrival_minutes) / totalDuration) * 100;
                   const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899'];
                   const bg = colors[(pIdx + tIdx) % colors.length];

                   return (
                     <motion.div
                       key={`${train.train_id}-${tIdx}`}
                       layout
                       initial={{ width: 0, opacity: 0, scale: 0.9 }}
                       animate={{ width: `${widthPercent}%`, opacity: 1, scale: 1 }}
                       transition={{ type: 'spring', stiffness: 120, damping: 15, delay: 0.05 }}
                       style={{
                         position: 'absolute',
                         left: `${leftPercent}%`,
                         top: '10%',
                         height: '80%',
                         background: bg,
                         borderRadius: '6px',
                         display: 'flex',
                         alignItems: 'center',
                         justifyContent: 'flex-start',
                         color: '#fff',
                         fontSize: '0.85rem',
                         fontWeight: 600,
                         boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                         cursor: 'pointer',
                         whiteSpace: 'nowrap',
                         overflow: 'hidden',
                         textOverflow: 'ellipsis'
                       }}
                       title={`${train.train_id} (${train.arrival_time} ${train.arrival_period} - ${train.departure_time} ${train.departure_period})`}
                     >
                        <span style={{ padding: '0 0.5rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{train.train_id}</span>
                     </motion.div>
                   )
                 })}
              </div>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  );
}
