import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [view, setView] = useState('home'); // 'home' or 'simulator'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="App">
      <Navbar theme={theme} toggleTheme={toggleTheme} setView={setView} activeView={view} />
      
      {view === 'home' ? (
        <Hero onGetStarted={() => setView('simulator')} />
      ) : (
        <Dashboard />
      )}
      
      <footer style={{ padding: '8rem 0 4rem', textAlign: 'center', background: 'var(--bg-base)' }}>
        <div className="container">
          <div style={{ width: '40px', height: '1px', background: 'var(--accent)', margin: '0 auto 2rem' }}></div>
          <p className="text-spacing-wide" style={{ color: 'var(--text-tertiary)', fontSize: '0.65rem', fontWeight: 700 }}>
            © 2026 NEUROSIM / PREDICTIVE_RELIABILITY / V2.0.4
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
