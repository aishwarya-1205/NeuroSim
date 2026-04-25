import React, { useState } from 'react';
import { Activity, Play, Settings, Box, Database, Zap } from 'lucide-react';

const SimulationForm = ({ onSimulate, isSimulating }) => {
  const [params, setParams] = useState({
    requestRate: 1000,
    servicesCount: 5,
    databaseLatency: 50,
    failureScenario: 'none',
    retryStrategy: 'none',
    cacheEnabled: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setParams({
      ...params,
      [name]: type === 'checkbox' ? checked : type === 'number' ? Number(value) : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSimulate(params);
  };

  const inputStyle = {
    width: '100%',
    background: 'var(--bg-base)',
    border: '1px solid var(--border-medium)',
    borderRadius: '4px',
    padding: '0.6rem 0.8rem',
    color: 'var(--text-primary)',
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    outline: 'none',
    transition: 'border-color 0.2s',
    marginTop: '0.5rem'
  };

  const labelStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    fontSize: '0.65rem',
    fontWeight: 700,
    color: 'var(--text-tertiary)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <label style={labelStyle}>
          <Activity size={12} />
          LOAD_RATE_RPS
        </label>
        <input 
          type="number" 
          name="requestRate" 
          style={inputStyle}
          value={params.requestRate}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div>
        <label style={labelStyle}>
          <Box size={12} />
          CLUSTER_NODES
        </label>
        <input 
          type="number" 
          name="servicesCount" 
          style={inputStyle}
          value={params.servicesCount}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div>
        <label style={labelStyle}>
          <Database size={12} />
          LATENCY_MS_BASE
        </label>
        <input 
          type="number" 
          name="databaseLatency" 
          style={inputStyle}
          value={params.databaseLatency}
          onChange={handleChange}
          min="1"
          required
        />
      </div>

      <div>
        <label style={labelStyle}>
          <Settings size={12} />
          FAILURE_SCENARIO
        </label>
        <select 
          name="failureScenario" 
          style={inputStyle}
          value={params.failureScenario}
          onChange={handleChange}
        >
          <option value="none">_NULL</option>
          <option value="traffic_spike">TRAFFIC_BURST</option>
          <option value="service_failure">NODE_OUTAGE</option>
          <option value="high_latency">LATENCY_DRIFT</option>
        </select>
      </div>

      <div>
        <label style={labelStyle}>
          <Zap size={12} />
          RETRY_LOGIC
        </label>
        <select 
          name="retryStrategy" 
          style={inputStyle}
          value={params.retryStrategy}
          onChange={handleChange}
        >
          <option value="none">_PASSIVE</option>
          <option value="exponential_backoff">EXP_BACKOFF</option>
        </select>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
        <div 
          onClick={() => handleChange({ target: { name: 'cacheEnabled', type: 'checkbox', checked: !params.cacheEnabled } })}
          style={{ 
            width: '36px', 
            height: '20px', 
            background: params.cacheEnabled ? 'var(--accent)' : 'var(--bg-base)', 
            border: '1px solid var(--border-medium)',
            borderRadius: '10px',
            position: 'relative',
            cursor: 'pointer',
            transition: 'background 0.2s'
          }}
        >
          <div style={{ 
            position: 'absolute', 
            top: '2px', 
            left: params.cacheEnabled ? '18px' : '2px', 
            width: '14px', 
            height: '14px', 
            background: 'white', 
            borderRadius: '50%',
            transition: 'left 0.2s'
          }}></div>
        </div>
        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>CACHING_LAYER</span>
      </div>

      <button 
        type="submit" 
        className="btn-tactile btn-accent" 
        style={{ width: '100%', marginTop: '1rem', justifyContent: 'center', padding: '1rem' }}
        disabled={isSimulating}
      >
        {isSimulating ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={16} className="float" /> COMPILING...
          </span>
        ) : (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Play size={16} fill="currentColor" /> INITIATE_RUN
          </span>
        )}
      </button>
    </form>
  );
};

export default SimulationForm;
