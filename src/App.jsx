import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';
import InputScreen from './components/InputScreen';
import ResultScreen from './components/ResultScreen';
import TimelineScreen from './components/TimelineScreen';
import ComparisonScreen from './components/ComparisonScreen';

import { calculateMinPlatforms, calculateOptimalIdleTime } from './utils/algorithms';

function App() {
  const [trains, setTrains] = useState([
    { train_id: 'TR-001', platform_number: '2', arrival_time: '09:30', arrival_period: 'AM', departure_time: '10:15', departure_period: 'AM', arrival_minutes: 570, departure_minutes: 615 },
    { train_id: 'TR-002', platform_number: '1', arrival_time: '11:00', arrival_period: 'AM', departure_time: '01:30', departure_period: 'PM', arrival_minutes: 660, departure_minutes: 810 },
    { train_id: 'TR-003', platform_number: '2', arrival_time: '12:00', arrival_period: 'PM', departure_time: '02:00', departure_period: 'PM', arrival_minutes: 720, departure_minutes: 840 },
    { train_id: 'TR-004', platform_number: '3', arrival_time: '03:15', arrival_period: 'PM', departure_time: '04:45', departure_period: 'PM', arrival_minutes: 915, departure_minutes: 1005 }
  ]);
  const [currentScreen, setCurrentScreen] = useState('input');
  
  const [results, setResults] = useState({ maxPlatforms: 0, minIdleTime: 0 });

  const runSimulation = () => {
    // START_TIMER
    const greedyStart = performance.now();
    // CALL processGreedy()
    const maxPlatforms = calculateMinPlatforms(trains);
    // END_TIMER
    const greedyEnd = performance.now();
    // greedy_time ← TIMER_VALUE
    const greedy_time = greedyEnd - greedyStart;

    // START_TIMER
    const dpStart = performance.now();
    // CALL processDP()
    const minIdleTime = calculateOptimalIdleTime(trains);
    // END_TIMER
    const dpEnd = performance.now();
    // dp_time ← TIMER_VALUE
    const dp_time = dpEnd - dpStart;

    console.log("Greedy Time Complexity: O(n log n)");
    console.log("Greedy Space Complexity: O(n)");
    
    console.log("DP Time Complexity: O(n^2)");
    console.log("DP Space Complexity: O(n)");
    
    if (greedy_time < dp_time) {
      console.log("Greedy is faster");
    } else {
      console.log("DP is slower but useful for optimization");
    }

    setResults({ maxPlatforms, minIdleTime, greedyTime: greedy_time, dpTime: dp_time });
    setCurrentScreen('result');
  };

  const navigateTo = (screen) => setCurrentScreen(screen);

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', position: 'relative' }}>
      {/* Animated Background Blobs */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <header style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative', zIndex: 10 }}>
         <h1 className="title text-gradient" style={{ display: 'inline-block' }}>
           SMART RAILWAY PLATFORM MANAGEMENT
         </h1>
         <p className="subtitle" style={{ marginTop: '0.5rem' }}>Next-generation dynamic scheduling interface</p>
      </header>

      <main style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start', minHeight: 'calc(100vh - 200px)', position: 'relative', zIndex: 10 }}>
         <AnimatePresence mode="wait">
            {currentScreen === 'input' && (
              <InputScreen key="input" trains={trains} setTrains={setTrains} onRunSimulation={runSimulation} />
            )}
            {currentScreen === 'result' && (
              <ResultScreen key="result" results={results} navigateTo={navigateTo} />
            )}
            {currentScreen === 'timeline' && (
              <TimelineScreen key="timeline" trains={trains} navigateTo={navigateTo} />
            )}
            {currentScreen === 'compare' && (
              <ComparisonScreen key="compare" navigateTo={navigateTo} results={results} />
            )}
         </AnimatePresence>
      </main>

      {/* Persistent Execution Notification Bar */}
      <div style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem',
        zIndex: 50,
        background: 'var(--glass-bg)',
        border: '1px solid var(--glass-border)',
        borderRadius: '12px',
        padding: '0.75rem 1.25rem',
        boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)'
      }}>
         <Activity size={20} className="text-gradient" />
         <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.2rem' }}>
                Latest Execution Time
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', fontFamily: 'monospace', fontWeight: 600, color: 'var(--text-primary)' }}>
                <span title="Greedy Algorithm">Greedy: {results.greedyTime !== undefined ? `${results.greedyTime.toFixed(2)} ms` : '--'}</span>
                <span title="Dynamic Programming" style={{ opacity: 0.5 }}>|</span>
                <span title="Dynamic Programming">DP: {results.dpTime !== undefined ? `${results.dpTime.toFixed(2)} ms` : '--'}</span>
            </div>
         </div>
      </div>
    </div>
  );
}

export default App;
