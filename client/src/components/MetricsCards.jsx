import React from 'react';
import { Clock, ShieldCheck, AlertCircle, Zap, Activity, Cpu } from 'lucide-react';

const MetricsCards = ({ results }) => {
  if (!results) return null;

  return (
    <div className="grid-broken">
      {/* Primary Metric - High Contrast */}
      <div className="grid-item-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-tertiary)', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          <Clock size={12} />
          LATENCY_AVG
        </div>
        <div className="editorial" style={{ fontSize: '3.5rem', fontWeight: 800, lineHeight: 1, letterSpacing: '-0.06em' }}>
          {results.estimatedResponseTime}<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-tertiary)', letterSpacing: '0', marginLeft: '4px' }}>MS</span>
        </div>
        <div style={{ 
          fontSize: '0.7rem', 
          fontWeight: 600, 
          padding: '0.2rem 0.5rem', 
          background: results.estimatedResponseTime < 200 ? 'var(--accent-soft)' : 'rgba(255, 255, 255, 0.05)', 
          color: results.estimatedResponseTime < 200 ? 'var(--accent)' : 'var(--text-tertiary)',
          borderRadius: '2px',
          width: 'fit-content'
        }}>
          {results.estimatedResponseTime < 500 ? 'SYSTEM_STABLE' : 'LATENCY_CRITICAL'}
        </div>
      </div>

      {/* Stability & Reliability - Compact Stack */}
      <div className="grid-item-span-4" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.75rem' }}>
           <div>
             <div className="text-spacing-wide" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem', fontSize: '0.6rem' }}>STABILITY_INDEX</div>
             <div className="editorial" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{results.systemStabilityScore}%</div>
           </div>
           <ShieldCheck size={18} color={results.systemStabilityScore > 80 ? 'var(--accent)' : 'var(--text-tertiary)'} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
           <div>
             <div className="text-spacing-wide" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem', fontSize: '0.6rem' }}>RELIABILITY_SCORE</div>
             <div className="editorial" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{100 - results.failureProbability}%</div>
           </div>
           <Activity size={18} color={results.failureProbability < 10 ? 'var(--accent)' : 'var(--text-tertiary)'} />
        </div>
      </div>

      {/* Bottleneck - Detailed UI */}
      <div className="grid-item-span-4" style={{ borderLeft: '1px solid var(--border-medium)', paddingLeft: '1.5rem' }}>
        <div className="text-spacing-wide" style={{ color: 'var(--text-tertiary)', marginBottom: '0.75rem', fontSize: '0.6rem' }}>CRITICAL_PATH_ANALYSIS</div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', background: 'var(--bg-surface-elevated)', padding: '1rem', borderRadius: '4px', border: '1px solid var(--border-medium)' }}>
           <div style={{ 
             width: '40px', 
             height: '40px', 
             borderRadius: '50%', 
             background: 'var(--accent)', 
             display: 'flex', 
             alignItems: 'center', 
             justifyContent: 'center',
             color: 'white'
           }}>
             <Zap size={20} fill="currentColor" />
           </div>
           <div>
             <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{results.bottleneckComponent}</div>
             <div style={{ fontSize: '0.7rem', color: 'var(--text-tertiary)' }}>Primary Bottleneck Detected</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsCards;
