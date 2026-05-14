import { useState } from 'react';
import axios from 'axios';
import { Rocket, Server, Database, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import './App.css';

function App() {
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);

  const triggerOrder = async () => {
    setStatus('loading');
    setResponse(null);
    setError(null);

    try {
      const res = await axios.post('http://127.0.0.1:3000/order', {
        items: ['MacBook Pro', 'Magic Mouse'],
        customer: 'John Doe'
      });
      
      setResponse(res.data);
      setStatus('success');
    } catch (err) {
      console.error(err);
      setError(err.response?.data || { message: err.message });
      setStatus('error');
    }
  };

  return (
    <div className="app-container">
      <div className="card">
        <div className="header">
          <h1>Distributed Tracing</h1>
          <p>OpenTelemetry + Jaeger Demo</p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div className={`status-badge ${status}`}>
            {status === 'idle' && 'System Ready'}
            {status === 'loading' && <><Loader2 className="pulse" size={16} style={{ marginRight: 8 }} /> Processing...</>}
            {status === 'success' && <><CheckCircle2 size={16} style={{ marginRight: 8 }} /> Success</>}
            {status === 'error' && <><AlertCircle size={16} style={{ marginRight: 8 }} /> Error</>}
          </div>
        </div>

        <button 
          className="btn" 
          onClick={triggerOrder} 
          disabled={status === 'loading'}
        >
          <Rocket size={20} />
          Launch Distributed Request
        </button>

        <div className="response-area">
          <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Live Trace Output
          </div>
          {status === 'idle' && <div style={{ color: '#475569' }}>// Click the button to start the trace flow</div>}
          {status === 'loading' && <div style={{ color: '#3b82f6' }}>// Request traveling through services...</div>}
          {response && (
            <pre style={{ color: '#10b981' }}>
              {JSON.stringify(response, null, 2)}
            </pre>
          )}
          {error && (
            <pre style={{ color: '#ef4444' }}>
              {JSON.stringify(error, null, 2)}
            </pre>
          )}
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', opacity: 0.5 }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
             <Server size={12} /> Gateway:3000
           </div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
             <Database size={12} /> Inventory:3001
           </div>
        </div>
      </div>

      <div className="footer">
        Check Jaeger UI at <a href="http://localhost:16686" target="_blank" rel="noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>http://localhost:16686</a>
      </div>
    </div>
  );
}

export default App;
