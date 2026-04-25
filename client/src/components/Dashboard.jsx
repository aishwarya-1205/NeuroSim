import React, { useState, useEffect } from 'react';
import { LayoutDashboard, History, Info, Activity, Terminal, Database, Shield, Zap, Search } from 'lucide-react';
import SimulationForm from './SimulationForm';
import MetricsCards from './MetricsCards';
import ExplanationPanel from './ExplanationPanel';
import HistoryList from './HistoryList';
import SimulationChart from './SimulationChart';
import InfrastructureMap from './InfrastructureMap';
import { runSimulation, getHistory } from '../api';

const Dashboard = () => {
  const [currentResult, setCurrentResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Error fetching history:', err);
    }
  };

  const handleSimulate = async (parameters) => {
    setIsSimulating(true);
    setError(null);
    try {
      const data = await runSimulation(parameters);
      setCurrentResult(data);
      fetchHistory();
    } catch (err) {
      setError('SIM_ENGINE_TIMEOUT: Connection lost or refused by the backend.');
      console.error(err);
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="main-content" style={{ paddingTop: '120px' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div className="text-spacing-wide" style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>SYSTEM_ROOT / CONTROL_PANEL</div>
            <h1 className="editorial weight-bold" style={{ fontSize: '3rem', letterSpacing: '-0.04em' }}>
              Sim <span style={{ color: 'var(--text-tertiary)' }}>Terminal</span>
            </h1>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
             <button className="btn-tactile">
               <Search size={16} />
               <span>FILTER_HISTORY</span>
             </button>
             <button className="btn-tactile btn-accent">
               <Database size={16} />
               <span>EXPORT_JSON</span>
             </button>
          </div>
        </div>

        {error && (
          <div className="card-layered" style={{ background: 'rgba(255, 79, 0, 0.05)', borderColor: 'rgba(255, 79, 0, 0.2)', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--accent)' }}>
              <Info size={20} />
              <span className="editorial" style={{ fontWeight: 600 }}>ERROR: {error}</span>
            </div>
          </div>
        )}

        <div className="grid-broken">
          {/* Sidebar Area - Config & History */}
          <div className="grid-item-span-4" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="card-layered" style={{ padding: '2rem' }}>
              <div className="text-spacing-wide" style={{ marginBottom: '1.5rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Terminal size={14} />
                <span>PARAMETERS</span>
              </div>
              <SimulationForm onSimulate={handleSimulate} isSimulating={isSimulating} />
            </div>

            <div className="card-layered" style={{ padding: '2rem' }}>
              <div className="text-spacing-wide" style={{ marginBottom: '1.5rem', opacity: 0.6, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <History size={14} />
                <span>SIM_HISTORY</span>
              </div>
              <HistoryList history={history} onLoadSimulation={setCurrentResult} />
            </div>
          </div>

          {/* Main Display Area */}
          <div className="grid-item-span-8">
            {currentResult ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="card-layered" style={{ padding: '1.5rem 2.5rem' }}>
                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                     <div>
                       <div className="text-spacing-wide" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>REPORT_ID</div>
                       <div className="editorial" style={{ fontSize: '1.25rem', fontWeight: 700 }}>{currentResult._id.slice(-12).toUpperCase()}</div>
                     </div>
                     <div style={{ textAlign: 'right' }}>
                        <div className="text-spacing-wide" style={{ color: 'var(--text-tertiary)', marginBottom: '0.25rem' }}>STATUS</div>
                        <div style={{ color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Activity size={14} /> ANALYZED
                        </div>
                     </div>
                   </div>
                   
                   <MetricsCards results={currentResult.results} />
                </div>

                <div className="card-layered" style={{ padding: '0' }}>
                   <InfrastructureMap parameters={currentResult.parameters} results={currentResult.results} />
                </div>

                <div className="grid-broken">
                   <div className="grid-item-span-12">
                     <div className="card-layered">
                        <div className="text-spacing-wide" style={{ marginBottom: '2rem', opacity: 0.6 }}>LATENCY_PROJECTION_MATRIX</div>
                        <div style={{ height: '350px' }}>
                          <SimulationChart parameters={currentResult.parameters} results={currentResult.results} />
                        </div>
                     </div>
                   </div>
                   
                   <div className="grid-item-span-12">
                      <ExplanationPanel aiExplanation={currentResult.aiExplanation} />
                   </div>
                </div>
              </div>
            ) : (
              <div className="card-layered" style={{ 
                height: '100%', 
                minHeight: '700px', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                borderStyle: 'dashed',
                background: 'transparent'
              }}>
                <div style={{ 
                  width: '120px', 
                  height: '120px', 
                  border: '1px solid var(--border-medium)', 
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '2rem',
                  position: 'relative'
                }}>
                  <div className="glow-subtle" style={{ width: '100px', height: '100px' }}></div>
                  <Terminal size={40} color="var(--text-tertiary)" />
                </div>
                <h3 className="editorial weight-bold" style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>SYSTEM_IDLE</h3>
                <p style={{ color: 'var(--text-secondary)', maxWidth: '320px', textAlign: 'center', fontSize: '0.9rem' }}>
                  Awaiting simulation parameters. Configure the node matrix on the left to initiate telemetry analysis.
                </p>
                <div style={{ marginTop: '2.5rem', display: 'flex', gap: '2rem', opacity: 0.4 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem' }}>
                    <Database size={14} /> DB_READY
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem' }}>
                    <Zap size={14} /> ENGINE_ACTIVE
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.7rem' }}>
                    <Shield size={14} /> SECURE_LINK
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
