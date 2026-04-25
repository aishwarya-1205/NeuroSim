import React from 'react';
import { ChevronRight, Clock, Hash, Activity } from 'lucide-react';

const HistoryList = ({ history, onLoadSimulation }) => {
  if (!history || history.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-tertiary)' }}>
        <div className="text-spacing-wide" style={{ fontSize: '0.6rem' }}>LOGS_EMPTY</div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      {history.slice(0, 8).map((sim) => (
        <div 
          key={sim._id} 
          onClick={() => onLoadSimulation(sim)}
          style={{ 
            background: 'var(--bg-base)', 
            border: '1px solid var(--border-subtle)', 
            borderRadius: '4px', 
            padding: '0.75rem 1rem',
            cursor: 'pointer',
            transition: 'var(--transition-fast)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-medium)';
            e.currentTarget.style.background = 'var(--bg-surface)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.background = 'var(--bg-base)';
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
            <div style={{ color: 'var(--text-tertiary)' }}>
              <Hash size={12} />
            </div>
            <div>
              <div className="editorial" style={{ fontSize: '0.85rem', fontWeight: 700 }}>
                {sim.parameters.requestRate} RPS
              </div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                {new Date(sim.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
          
          <div style={{ textAlign: 'right' }}>
            <div style={{ 
              fontSize: '0.7rem', 
              fontWeight: 800, 
              color: sim.results.systemStabilityScore >= 80 ? 'var(--accent)' : 'var(--text-tertiary)' 
            }}>
              {sim.results.systemStabilityScore}%
            </div>
          </div>
          
          <ChevronRight size={14} color="var(--border-medium)" />
        </div>
      ))}
      {history.length > 8 && (
        <button className="btn-tactile" style={{ width: '100%', justifyContent: 'center', padding: '0.5rem', fontSize: '0.7rem', marginTop: '0.5rem' }}>
          VIEW_ALL_LOGS
        </button>
      )}
    </div>
  );
};

export default HistoryList;
