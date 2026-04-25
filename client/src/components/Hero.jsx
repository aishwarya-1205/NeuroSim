import React from 'react';
import { ArrowRight, Zap, Play, Terminal, Cpu, Network } from 'lucide-react';

const Hero = ({ onGetStarted }) => {
  return (
    <section className="section-padding" style={{ position: 'relative', overflow: 'hidden', minHeight: '90vh', display: 'flex', alignItems: 'center' }}>
      <div className="glow-subtle" style={{ top: '-10%', right: '-10%' }}></div>
      <div className="grain"></div>

      <div className="container">
        <div className="asymmetric-grid">
          {/* Left Content - Headline Editorial */}
          <div style={{ zIndex: 1 }}>
            <div className="text-spacing-wide" style={{ color: 'var(--accent)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Zap size={14} fill="currentColor" />
              <span>Reliability Engineering v2.0</span>
            </div>

            <h1 className="heading-hero editorial">
              <span className="weight-light" style={{ color: 'var(--text-tertiary)' }}>Simulate</span>
              <span className="weight-bold">System</span>
              <span className="weight-bold" style={{ color: 'var(--accent)' }}>Behaviour</span>
              <span className="weight-light" style={{ fontSize: '0.5em', textTransform: 'none', letterSpacing: '0' }}>with predictive precision.</span>
            </h1>

            <p style={{
              fontSize: '1.1rem',
              color: 'var(--text-secondary)',
              maxWidth: '540px',
              marginBottom: '3rem',
              lineHeight: '1.6',
              letterSpacing: '-0.01em'
            }}>
              Model complex microservices architectures and simulate catastrophic failures.
              Move beyond monitoring to <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>predictive resilience</span>.
            </p>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button className="btn-tactile btn-accent" onClick={onGetStarted} style={{ padding: '1rem 2rem' }}>
                <Play size={18} fill="currentColor" />
                <span>INITIALIZE SIMULATION</span>
              </button>
              <button className="btn-tactile" style={{ padding: '1rem 2rem' }}>
                <Terminal size={18} />
                <span>DOCS</span>
              </button>
            </div>

            <div style={{ marginTop: '4rem', display: 'flex', gap: '3rem' }}>
              <div>
                <div className="editorial weight-bold" style={{ fontSize: '1.5rem' }}>99.99%</div>
                <div className="text-spacing-wide" style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>Confidence Interval</div>
              </div>
              <div>
                <div className="editorial weight-bold" style={{ fontSize: '1.5rem' }}>&lt; 200ms</div>
                <div className="text-spacing-wide" style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>Inference Latency</div>
              </div>
            </div>
          </div>

          {/* Right Content - Interactive Simulation Preview */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div className="card-layered hover-tilt" style={{
              width: '100%',
              maxWidth: '500px',
              height: '500px',
              display: 'flex',
              flexDirection: 'column',
              padding: '1.5rem',
              background: 'rgba(10, 10, 10, 0.8)',
              border: '1px solid var(--border-medium)',
              boxShadow: 'var(--shadow-depth)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f56' }}></div>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#27c93f' }}></div>
                </div>
                <div className="text-spacing-wide" style={{ fontSize: '0.6rem' }}>LIVE_SIM_V1.04</div>
              </div>

              <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="300" height="300" viewBox="0 0 300 300">
                  <defs>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Central Node */}
                  <circle cx="150" cy="150" r="40" fill="none" stroke="var(--accent)" strokeWidth="2" filter="url(#glow)">
                    <animate attributeName="r" values="38;42;38" dur="3s" repeatCount="indefinite" />
                  </circle>
                  <Cpu x="135" y="135" size={30} color="var(--accent)" />

                  {/* Satellite Nodes */}
                  {[0, 60, 120, 180, 240, 300].map((angle, i) => {
                    const x = 150 + 100 * Math.cos((angle * Math.PI) / 180);
                    const y = 150 + 100 * Math.sin((angle * Math.PI) / 180);
                    return (
                      <g key={i}>
                        <line x1="150" y1="150" x2={x} y2={y} stroke="var(--border-medium)" strokeWidth="1" strokeDasharray="4 4" />
                        <circle cx={x} cy={y} r="10" fill="var(--bg-surface-elevated)" stroke="var(--border-medium)" />
                        <circle cx={x} cy={y} r="4" fill={i % 2 === 0 ? "var(--accent)" : "var(--text-tertiary)"}>
                          <animate attributeName="opacity" values="1;0.3;1" dur={`${2 + i}s`} repeatCount="indefinite" />
                        </circle>
                      </g>
                    );
                  })}
                </svg>

                {/* Overlay UI elements */}
                <div style={{
                  position: 'absolute',
                  bottom: '10%',
                  left: '5%',
                  right: '5%',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: '4px',
                  padding: '1rem',
                  fontSize: '0.7rem',
                  fontFamily: 'monospace'
                }}>
                  <div style={{ color: 'var(--accent)' }}>&gt; INJECTING_LATENCY_SPIKE...</div>
                  <div style={{ color: 'var(--text-secondary)' }}>&gt; NODE_04: 142ms delay detected</div>
                  <div style={{ color: 'var(--text-secondary)' }}>&gt; REDIRECTING traffic to secondary node...</div>
                </div>
              </div>
            </div>

            {/* Background Decorative Element */}
            <div style={{
              position: 'absolute',
              top: '-10%',
              left: '-10%',
              width: '120%',
              height: '120%',
              border: '1px solid var(--border-subtle)',
              borderRadius: '50%',
              zIndex: -1
            }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
