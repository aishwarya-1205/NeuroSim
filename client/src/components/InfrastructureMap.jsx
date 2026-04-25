import React from 'react';
import { Database, Server, Globe, Cpu, Activity } from 'lucide-react';

const InfrastructureMap = ({ parameters, results }) => {
  if (!parameters || !results) return null;

  const services = Array.from({ length: Math.min(parameters.servicesCount, 12) }, (_, i) => i);
  const isHealthy = results.systemStabilityScore >= 80;
  const isWarning = results.systemStabilityScore < 80 && results.systemStabilityScore >= 50;

  const getStatusColor = () => {
    if (isHealthy) return 'var(--accent)';
    if (isWarning) return '#EAB308'; // Warning Yellow
    return '#EF4444'; // Critical Red
  };

  return (
    <div className="card-layered" style={{ border: 'none', background: 'transparent', padding: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <h3 className="editorial" style={{ fontSize: '1.25rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Globe size={18} color="var(--accent)" />
          TOPOLOGY_BLUEPRINT
        </h3>
        <div className="text-spacing-wide" style={{ fontSize: '0.6rem', color: 'var(--text-tertiary)' }}>
          NODES_ACTIVE: {parameters.servicesCount}
        </div>
      </div>

      <div style={{ position: 'relative', height: '400px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at center, rgba(255, 79, 0, 0.03) 0%, transparent 70%)', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}>
        {/* Connection Lines */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
          {services.map((s, i) => {
             const xPos = 15 + (i * (70 / (services.length - 1 || 1)));
             return (
               <g key={i}>
                <line 
                  x1="50%" y1="50%" 
                  x2={`${xPos}%`} y2={i % 2 === 0 ? '25%' : '75%'}
                  stroke="var(--border-medium)"
                  strokeWidth="0.5"
                />
                <circle cx={`${xPos}%`} cy={i % 2 === 0 ? '25%' : '75%'} r="2" fill="var(--border-medium)" />
               </g>
             );
          })}
          <line x1="50%" y1="50%" x2="50%" y2="85%" stroke="var(--border-medium)" strokeWidth="1" strokeDasharray="4 4" />
        </svg>

        {/* Central Gateway (Load Balancer) */}
        <div style={{ 
          zIndex: 1, 
          width: '64px', height: '64px', 
          borderRadius: '4px', 
          background: 'var(--bg-base)', 
          border: '1px solid var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 20px rgba(255, 79, 0, 0.1)'
        }}>
          <Server color="var(--accent)" size={24} />
          <div style={{ position: 'absolute', bottom: '-20px', fontSize: '0.6rem', fontWeight: 800, color: 'var(--accent)' }}>GATEWAY_01</div>
        </div>

        {/* Services Nodes */}
        {services.map((s, i) => {
           const xPos = 15 + (i * (70 / (services.length - 1 || 1)));
           const statusColor = getStatusColor();
           return (
            <div 
              key={i}
              style={{
                position: 'absolute',
                left: `${xPos}%`,
                top: i % 2 === 0 ? '20%' : '70%',
                transform: 'translateX(-50%)',
                width: '32px', height: '32px',
                borderRadius: '2px',
                background: 'var(--bg-surface)',
                border: `1px solid ${i % 3 === 0 && !isHealthy ? '#EF4444' : 'var(--border-medium)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 1
              }}
            >
              <Cpu size={14} color={i % 3 === 0 && !isHealthy ? '#EF4444' : 'var(--text-tertiary)'} />
            </div>
          );
        })}

        {/* Database Node */}
        <div style={{ 
          position: 'absolute', 
          bottom: '8%', 
          left: '50%', 
          transform: 'translateX(-50%)',
          width: '50px', height: '50px',
          borderRadius: '4px',
          background: 'var(--bg-base)',
          border: results.bottleneckComponent === 'Database' ? '1px solid #EF4444' : '1px solid var(--border-medium)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 1
        }}>
          <Database size={20} color={results.bottleneckComponent === 'Database' ? '#EF4444' : 'var(--text-tertiary)'} />
          <div style={{ position: 'absolute', bottom: '-18px', fontSize: '0.6rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>PERSISTENCE_L1</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
          <div style={{ width: '6px', height: '6px', background: 'var(--accent)' }}></div> NODE_NOMINAL
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
          <div style={{ width: '6px', height: '6px', background: '#EF4444' }}></div> NODE_STRESSED
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.65rem', fontWeight: 700, color: 'var(--text-tertiary)' }}>
          <div style={{ width: '6px', height: '6px', border: '1px solid var(--border-medium)' }}></div> NODE_IDLE
        </div>
      </div>
    </div>
  );
};

export default InfrastructureMap;
