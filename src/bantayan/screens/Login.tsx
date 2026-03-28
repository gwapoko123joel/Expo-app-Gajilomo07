
import { useNavigate } from 'react-router-dom';
import { LogoMark, LoginIcon } from '../components/Icons';
import '../styles.css';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Bypass actual auth and navigate straight to dashboard
    navigate('/dashboard');
  };

  return (
    <div className="bantayan-app">
      <div className="login-wrap">
        <div className="login-card">
          <div className="login-logo">
            <div className="login-logo-mark">
              <LogoMark />
            </div>
            <div className="login-title">Bantayan Care System</div>
            <div className="login-sub">Barangay Health Care Coordination</div>
          </div>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Unique Access ID</label>
              <input 
                className="form-input" 
                type="text" 
                placeholder="e.g. CGR-2024-0042" 
                defaultValue="CGR-2024-0042" 
                required 
              />
              <div className="form-hint">Your access ID links you to assigned patients only</div>
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                className="form-input" 
                type="password" 
                placeholder="••••••••" 
                defaultValue="password" 
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '4px' }}>
              <LoginIcon />  Sign in
            </button>
          </form>
          <div style={{ textAlign: 'center', marginTop: '14px', fontSize: '11px', color: 'var(--text3)' }}>
            Barangay Bantayan, Cebu &middot; DOH Affiliated
          </div>
        </div>
      </div>
    </div>
  );
}
