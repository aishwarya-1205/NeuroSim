import React from 'react';
import { Sun, Moon, Zap, Activity, Globe, Command } from 'lucide-react';

const Navbar = ({ theme, toggleTheme, setView, activeView }) => {
  return (
    <div style={{
      position: 'fixed',
      top: '24px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1000,
      width: 'max-content',
      minWidth: '800px'
    }}>
      <nav className="glass-panel" style={{ 
        height: '64px', 
        display: 'flex',
        alignItems: 'center',
        padding: '0 8px 0 24px',
        borderRadius: '32px',
        border: '1px solid var(--border-medium)',
        justifyContent: 'space-between',
        width: '100%'
      }}>
        {/* Logo */}
        <div 
          onClick={() => setView('home')} 
          style={{ 
            cursor: 'pointer', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.75rem'
          }}
        >
          <div style={{ 
            width: '32px', 
            height: '32px', 
            background: 'linear-gradient(135deg, #FF8A65, #FF5252)', 
            borderRadius: '50%',
            boxShadow: '0 4px 12px rgba(255, 82, 82, 0.3)'
          }}></div>
          <span className="editorial" style={{ 
            color: 'var(--text-primary)', 
            fontWeight: 800, 
            fontSize: '1rem',
            letterSpacing: '-0.02em'
          }}>NEUROSIM</span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button
            className="editorial"
            onClick={() => setView('home')}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: activeView === 'home' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              transition: 'color 0.2s'
            }}
          >
            Home
          </button>
          <button
            className="editorial"
            onClick={() => setView('simulator')}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: activeView === 'simulator' ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem',
              transition: 'color 0.2s'
            }}
          >
            Simulator
          </button>
          <button
            className="editorial"
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem'
            }}
          >
            Pricing
          </button>
          <button
            className="editorial"
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer', 
              color: 'var(--text-secondary)',
              fontWeight: 600,
              fontSize: '0.85rem'
            }}
          >
            Docs
          </button>
        </div>

        {/* CTA & Theme */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button 
            className="btn-tactile" 
            onClick={toggleTheme} 
            style={{ 
              background: 'none', 
              border: 'none', 
              boxShadow: 'none', 
              padding: '0.5rem', 
              borderRadius: '50%',
              color: 'var(--text-secondary)'
            }}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button 
            onClick={() => setView('simulator')}
            style={{ 
              background: 'var(--text-primary)', 
              color: 'var(--bg-base)', 
              border: 'none',
              padding: '0.6rem 1.5rem',
              borderRadius: '24px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              transition: 'transform 0.2s, opacity 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
            onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
          >
            Get Started
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
