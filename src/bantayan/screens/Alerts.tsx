
import { useNavigate } from 'react-router-dom';
import { CriticalAlertIcon, WarningAlertIcon } from '../components/Icons';

export default function Alerts() {
  const navigate = useNavigate();

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Alerts</div>
          <div className="page-sub">3 active &middot; 1 critical</div>
        </div>
        <button className="btn">Mark all read</button>
      </div>

      <div className="card">
        <div className="card-title">Active alerts</div>
        
        <div className="alert-item">
          <div className="alert-icon crit">
            <CriticalAlertIcon />
          </div>
          <div style={{ flex: 1 }}>
            <div className="alert-title">Critical: BP severely elevated</div>
            <div className="alert-desc">Lourdes Dela Cruz &middot; 158/96 mmHg &mdash; threshold exceeded (&gt;150/90)</div>
            <div className="alert-time">09:14 &middot; March 14, 2026</div>
          </div>
          <div style={{ display: 'flex', gap: '6px', flexShrink: 0, marginLeft: '10px' }}>
            <button className="btn btn-danger" style={{ fontSize: '11px', padding: '4px 10px' }} onClick={() => navigate('/video')}>Call doctor</button>
            <button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>Resolve</button>
          </div>
        </div>
        
        <div className="alert-item">
          <div className="alert-icon warn">
            <WarningAlertIcon />
          </div>
          <div style={{ flex: 1 }}>
            <div className="alert-title">Warning: Heart rate elevated</div>
            <div className="alert-desc">Lourdes Dela Cruz &middot; 104 bpm &mdash; normal range is 60&ndash;100 bpm</div>
            <div className="alert-time">09:14 &middot; March 14, 2026</div>
          </div>
          <div style={{ flexShrink: 0, marginLeft: '10px' }}>
            <button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>Resolve</button>
          </div>
        </div>

        <div className="alert-item">
          <div className="alert-icon warn">
            <WarningAlertIcon />
          </div>
          <div style={{ flex: 1 }}>
            <div className="alert-title">Warning: Blood glucose rising</div>
            <div className="alert-desc">Jose Ramos &middot; 148 mg/dL &mdash; above target range for Type 2 diabetes</div>
            <div className="alert-time">07:30 &middot; March 14, 2026</div>
          </div>
          <div style={{ flexShrink: 0, marginLeft: '10px' }}>
            <button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>Resolve</button>
          </div>
        </div>

      </div>

      <div className="card" style={{ marginTop: '12px' }}>
        <div className="card-title">Resolved today <span className="card-title-sub">2 earlier</span></div>
        <div style={{ color: 'var(--text3)', fontSize: '12px', padding: '8px 0' }}>
          Low SpO₂ warning &mdash; Ricardo Padilla &middot; resolved 06:55
        </div>
        <div style={{ color: 'var(--text3)', fontSize: '12px', padding: '4px 0' }}>
          Temperature spike &mdash; Elena Bautista &middot; resolved 08:20
        </div>
      </div>
    </>
  );
}
