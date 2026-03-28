
import { useNavigate } from 'react-router-dom';
import { PlusIcon, CriticalAlertIcon, WarningAlertIcon } from '../components/Icons';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Good morning, Maria</div>
          <div className="page-sub">Saturday, March 14, 2026 &middot; 4 patients assigned</div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/vitals')}>
          <PlusIcon /> Log vitals
        </button>
      </div>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-label">total patients</div>
          <div className="stat-val">4</div>
          <div className="stat-sub stat-up">2 stable today</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">active alerts</div>
          <div className="stat-val" style={{ color: 'var(--red-mid)' }}>3</div>
          <div className="stat-sub stat-down">1 critical</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">vitals logged</div>
          <div className="stat-val">12</div>
          <div className="stat-sub" style={{ color: 'var(--text3)' }}>today</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">reports due</div>
          <div className="stat-val">2</div>
          <div className="stat-sub stat-down">weekly pending</div>
        </div>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">
            Assigned patients <span className="card-title-sub">4 total</span>
          </div>
          <div className="patient-row" onClick={() => navigate('/vitals')}>
            <div className="pt-av" style={{ background: '#E6F1FB', color: '#0C447C' }}>LD</div>
            <div>
              <div className="pt-name">Lourdes Dela Cruz</div>
              <div className="pt-detail">F &middot; 72 &middot; Purok 3</div>
            </div>
            <span className="status-pill pill-critical">Critical</span>
          </div>
          <div className="patient-row">
            <div className="pt-av" style={{ background: '#EAF3DE', color: '#27500A' }}>JR</div>
            <div>
              <div className="pt-name">Jose Ramos</div>
              <div className="pt-detail">M &middot; 68 &middot; Purok 1</div>
            </div>
            <span className="status-pill pill-stable">Stable</span>
          </div>
          <div className="patient-row">
            <div className="pt-av" style={{ background: '#FAEEDA', color: '#633806' }}>EB</div>
            <div>
              <div className="pt-name">Elena Bautista</div>
              <div className="pt-detail">F &middot; 55 &middot; Purok 5</div>
            </div>
            <span className="status-pill pill-monitoring">Monitoring</span>
          </div>
          <div className="patient-row">
            <div className="pt-av" style={{ background: '#E1F5EE', color: '#085041' }}>RP</div>
            <div>
              <div className="pt-name">Ricardo Padilla</div>
              <div className="pt-detail">M &middot; 81 &middot; Purok 2</div>
            </div>
            <span className="status-pill pill-stable">Stable</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="card">
            <div className="card-title">
              Latest vitals <span className="card-title-sub">Lourdes D.</span>
            </div>
            <div className="vital-grid">
              <div className="vital-cell">
                <div className="vital-name">blood pressure</div>
                <div className="vital-val">158<span className="vital-unit">/96 mmHg</span></div>
                <div className="vital-trend stat-down">&uarr; High</div>
              </div>
              <div className="vital-cell">
                <div className="vital-name">heart rate</div>
                <div className="vital-val">104<span className="vital-unit"> bpm</span></div>
                <div className="vital-trend stat-down">&uarr; Elevated</div>
              </div>
              <div className="vital-cell">
                <div className="vital-name">SpO₂</div>
                <div className="vital-val">94<span className="vital-unit">%</span></div>
                <div className="vital-trend stat-up">&darr; Monitor</div>
              </div>
              <div className="vital-cell">
                <div className="vital-name">temperature</div>
                <div className="vital-val">37.8<span className="vital-unit">&deg;C</span></div>
                <div className="vital-trend stat-up">Normal</div>
              </div>
            </div>
          </div>
          
          <div className="card">
            <div className="card-title">Recent alerts</div>
            <div className="alert-item">
              <div className="alert-icon crit">
                <CriticalAlertIcon />
              </div>
              <div>
                <div className="alert-title">BP critically high</div>
                <div className="alert-desc">Lourdes D. &middot; 158/96 mmHg</div>
                <div className="alert-time">09:14 today</div>
              </div>
            </div>
            <div className="alert-item">
              <div className="alert-icon warn">
                <WarningAlertIcon />
              </div>
              <div>
                <div className="alert-title">Heart rate elevated</div>
                <div className="alert-desc">Lourdes D. &middot; 104 bpm</div>
                <div className="alert-time">09:14 today</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
