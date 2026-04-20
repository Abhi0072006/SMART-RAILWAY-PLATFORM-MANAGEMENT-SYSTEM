import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Train, Clock, ArrowRight, Play, Plus, Trash2, AlertCircle, Edit2, X } from 'lucide-react';
import TimelineScreen from './TimelineScreen';

export default function InputScreen({ trains, setTrains, onRunSimulation }) {
  const [trainId, setTrainId] = useState('');
  const [platformNumber, setPlatformNumber] = useState('');
  const [arrivalTime, setArrivalTime] = useState('');
  const [departureTime, setDepartureTime] = useState('');
  
  const [editingIndex, setEditingIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleEdit = (index) => {
    const t = trains[index];
    setTrainId(t.train_id);
    setPlatformNumber(t.platform_number.toString());
    
    // Convert minutes back to 24-hour string for the HTML time input
    const roundedArr = Math.round(t.arrival_minutes);
    const hArr = Math.floor(roundedArr / 60).toString().padStart(2, '0');
    const mArr = (roundedArr % 60).toString().padStart(2, '0');
    setArrivalTime(`${hArr}:${mArr}`);
    
    const roundedDep = Math.round(t.departure_minutes);
    const hDep = Math.floor(roundedDep / 60).toString().padStart(2, '0');
    const mDep = (roundedDep % 60).toString().padStart(2, '0');
    setDepartureTime(`${hDep}:${mDep}`);
    
    setEditingIndex(index);
    setErrorMsg('');
  };

  const cancelEdit = () => {
    setTrainId('');
    setPlatformNumber('');
    setArrivalTime('');
    setDepartureTime('');
    setEditingIndex(null);
    setErrorMsg('');
  };

  const handleAddTrain = (e) => {
    e.preventDefault();
    if (!trainId || !platformNumber || !arrivalTime || !departureTime) return;

    // The native time input returns "HH:MM" strictly in 24-hour format
    const [arrH, arrM] = arrivalTime.split(':').map(Number);
    const arrMinutes = arrH * 60 + arrM;
    
    const [depH, depM] = departureTime.split(':').map(Number);
    const depMinutes = depH * 60 + depM;

    if (depMinutes <= arrMinutes) {
        setErrorMsg('Error: Invalid timing (Departure must be after Arrival)');
        return;
    }
    setErrorMsg('');
    
    const arrPeriod = arrH >= 12 ? 'PM' : 'AM';
    const arr12H = `${arrH % 12 === 0 ? 12 : arrH % 12}:${arrM.toString().padStart(2, '0')}`;

    const depPeriod = depH >= 12 ? 'PM' : 'AM';
    const dep12H = `${depH % 12 === 0 ? 12 : depH % 12}:${depM.toString().padStart(2, '0')}`;
    
    const newTrain = {
      train_id: trainId,
      platform_number: platformNumber.replace('P', ''), // clean up P if embedded
      arrival_time: arr12H,
      arrival_period: arrPeriod,
      departure_time: dep12H,
      departure_period: depPeriod,
      arrival_minutes: arrMinutes,
      departure_minutes: depMinutes
    };

    if (editingIndex !== null) {
      const updatedTrains = [...trains];
      updatedTrains[editingIndex] = newTrain;
      setTrains(updatedTrains);
      setEditingIndex(null);
    } else {
      setTrains([...trains, newTrain]);
    }

    setTrainId('');
    setPlatformNumber('');
    setArrivalTime('');
    setDepartureTime('');
  };

  const removeTrain = (index) => {
    setTrains(trains.filter((_, i) => i !== index));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="glass-panel"
      style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', width: '100%' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 className="title text-gradient">Train Schedule Input</h2>
        <p className="subtitle">Enter explicit platform assignments</p>
      </div>

      {errorMsg && (
         <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertCircle size={20} />
            {errorMsg}
         </div>
      )}

      <form onSubmit={handleAddTrain} style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) 100px 2fr 2fr auto', gap: '1rem', marginBottom: '2rem', alignItems: 'end' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Train ID</label>
          <input
            required
            type="text"
            className="input-field"
            placeholder="TR-001"
            value={trainId}
            onChange={(e) => setTrainId(e.target.value)}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Platform</label>
          <input
            required
            type="text"
            className="input-field"
            placeholder="2"
            value={platformNumber}
            onChange={(e) => setPlatformNumber(e.target.value)}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Arrival</label>
          <input
            required
            type="time"
            className="input-field"
            value={arrivalTime}
            onChange={(e) => setArrivalTime(e.target.value)}
          />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Departure</label>
          <input
            required
            type="time"
            className="input-field"
            value={departureTime}
            onChange={(e) => setDepartureTime(e.target.value)}
          />
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className={editingIndex !== null ? "btn btn-primary" : "btn btn-secondary"} style={{ height: '46px', flex: 1, padding: '0 1rem' }}>
              {editingIndex !== null ? <Edit2 size={16} /> : <Plus size={18} />} 
              {editingIndex !== null ? 'Update' : 'Add'}
          </button>
          {editingIndex !== null && (
             <button type="button" onClick={cancelEdit} className="btn btn-outline" style={{ height: '46px', padding: '0 1rem' }} title="Cancel Edit">
                <X size={18} />
             </button>
          )}
        </div>
      </form>

      {trains.length > 0 ? (
        <div className="glass-card" style={{ marginBottom: '2rem', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.02)' }}>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Train ID</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Platform</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Arrival Time</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500 }}>Departure Time</th>
                <th style={{ padding: '1rem', color: 'var(--text-secondary)', fontWeight: 500, textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {trains.map((train, index) => (
                  <motion.tr
                    key={index}
                    layout
                    initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.95, filter: 'blur(2px)' }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                    style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
                  >
                    <td style={{ padding: '1rem', fontWeight: 600 }}>{train.train_id}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ background: 'var(--glass-bg)', padding: '0.25rem 0.75rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                        P{train.platform_number}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ArrowRight size={14} className="text-gradient" /> 
                        {train.arrival_time} <span style={{ color: 'var(--text-secondary)', fontSize: '0.85em' }}>{train.arrival_period}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={14} className="text-gradient" /> 
                        {train.departure_time} <span style={{ color: 'var(--text-secondary)', fontSize: '0.85em' }}>{train.departure_period}</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                        <button className="btn btn-outline" onClick={() => handleEdit(index)} style={{ padding: '0.5rem', border: '1px solid var(--glass-border)' }}>
                          <Edit2 size={16} color="var(--accent-secondary)" />
                        </button>
                        <button className="btn btn-danger" onClick={() => removeTrain(index)} style={{ padding: '0.5rem' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)', background: 'var(--glass-bg)', borderRadius: '12px', marginBottom: '2rem' }}>
          <Train size={48} style={{ opacity: 0.5, margin: '0 auto 1rem' }} />
          <p>No trains added yet. Add some trains to begin.</p>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '4rem' }}>
        <button
          className="btn btn-primary"
          onClick={onRunSimulation}
          disabled={trains.length === 0}
          style={{ opacity: trains.length === 0 ? 0.5 : 1, padding: '1rem 3rem', fontSize: '1.125rem' }}
        >
          <Play size={20} /> Run Simulation
        </button>
      </div>

      {trains.length > 0 && (
        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '2px dashed var(--glass-border)' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
               <h2 className="title text-gradient">Live Schedule Preview</h2>
               <p className="subtitle">Visualizing current assignments in real-time</p>
            </div>
            <TimelineScreen trains={trains} navigateTo={() => {}} embedded={true} />
        </div>
      )}
    </motion.div>
  );
}
