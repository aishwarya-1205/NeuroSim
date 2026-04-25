import React from 'react';
import { Sparkles, CheckCircle2, AlertTriangle, Lightbulb, Terminal, Zap } from 'lucide-react';

const ExplanationPanel = ({ aiExplanation }) => {
  if (!aiExplanation) return null;

  const sectionHeaderStyle = {
    fontSize: '0.65rem',
    fontWeight: 800,
    color: 'var(--text-tertiary)',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.1em'
  };

  const blockStyle = {
    background: 'var(--bg-base)',
    padding: '1.5rem',
    borderRadius: '4px',
    border: '1px solid var(--border-subtle)',
    lineHeight: '1.6',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)'
  };

  return (
    <div className="card-layered" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 className="editorial" style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles size={20} color="var(--accent)" />
          NEURAL_INSIGHTS
        </h3>
        <div style={{ padding: '0.25rem 0.75rem', background: 'var(--accent-soft)', color: 'var(--accent)', borderRadius: '20px', fontSize: '0.6rem', fontWeight: 700 }}>
          AI_OPTIMIZED
        </div>
      </div>

      <div className="grid-broken">
        <div className="grid-item-span-12">
          <h4 style={sectionHeaderStyle}>
            <Terminal size={12} /> BEHAVIOR_ANALYSIS
          </h4>
          <div style={blockStyle}>
            <p style={{ color: 'var(--text-primary)', marginBottom: '0.5rem', fontWeight: 600 }}>Summary:</p>
            {aiExplanation.explanation}
          </div>
        </div>

        <div className="grid-item-span-12">
          <h4 style={sectionHeaderStyle}>
            <Lightbulb size={12} /> ROOT_CAUSE_DETERMINATION
          </h4>
          <div style={{ ...blockStyle, borderColor: 'var(--border-medium)', borderLeft: '3px solid var(--accent)' }}>
            {aiExplanation.why}
          </div>
        </div>

        <div className="grid-item-span-12">
          <h4 style={sectionHeaderStyle}>
            <CheckCircle2 size={12} /> STRATEGIC_REMEDIATION
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            {aiExplanation.suggestions.map((s, i) => (
              <div key={i} style={{ 
                display: 'flex', 
                gap: '1rem', 
                background: 'rgba(255, 255, 255, 0.02)', 
                padding: '1.25rem', 
                borderRadius: '4px', 
                border: '1px solid var(--border-subtle)',
                transition: 'var(--transition-fast)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
              >
                <div style={{ color: 'var(--accent)', fontWeight: 800 }}>{i + 1}.</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplanationPanel;
