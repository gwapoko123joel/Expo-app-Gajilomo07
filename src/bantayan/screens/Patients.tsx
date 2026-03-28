
import { PlusIcon } from '../components/Icons';

export default function Patients() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Patients</div>
          <div className="page-sub">4 assigned to your access ID</div>
        </div>
        <button className="btn btn-primary">
          <PlusIcon /> Add patient
        </button>
      </div>
      <div className="card">
        <div className="card-title">Patient roster</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px', tableLayout: 'fixed' }}>
            <thead>
              <tr style={{ borderBottom: '0.5px solid var(--border)' }}>
                <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500, color: 'var(--text3)', fontSize: '10px', fontFamily: "'DM Mono', monospace" }}>Patient</th>
                <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500, color: 'var(--text3)', fontSize: '10px', fontFamily: "'DM Mono', monospace" }}>Age</th>
                <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500, color: 'var(--text3)', fontSize: '10px', fontFamily: "'DM Mono', monospace" }}>Condition</th>
                <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500, color: 'var(--text3)', fontSize: '10px', fontFamily: "'DM Mono', monospace" }}>Status</th>
                <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500, color: 'var(--text3)', fontSize: '10px', fontFamily: "'DM Mono', monospace" }}>Last check</th>
                <th style={{ padding: '6px 8px' }}></th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '0.5px solid var(--border)' }}>
                <td style={{ padding: '10px 8px' }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)' }}>Lourdes Dela Cruz</div>
                  <div style={{ color: 'var(--text3)', fontSize: '11px' }}>F &middot; Purok 3</div>
                </td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>72</td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>Hypertension, CHD</td>
                <td style={{ padding: '10px 8px' }}><span className="status-pill pill-critical">Critical</span></td>
                <td style={{ padding: '10px 8px', color: 'var(--text3)', fontFamily: "'DM Mono', monospace", fontSize: '11px' }}>09:14 today</td>
                <td style={{ padding: '10px 8px' }}><button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>View</button></td>
              </tr>
              <tr style={{ borderBottom: '0.5px solid var(--border)' }}>
                <td style={{ padding: '10px 8px' }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)' }}>Jose Ramos</div>
                  <div style={{ color: 'var(--text3)', fontSize: '11px' }}>M &middot; Purok 1</div>
                </td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>68</td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>Diabetes Type 2</td>
                <td style={{ padding: '10px 8px' }}><span className="status-pill pill-stable">Stable</span></td>
                <td style={{ padding: '10px 8px', color: 'var(--text3)', fontFamily: "'DM Mono', monospace", fontSize: '11px' }}>07:30 today</td>
                <td style={{ padding: '10px 8px' }}><button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>View</button></td>
              </tr>
              <tr style={{ borderBottom: '0.5px solid var(--border)' }}>
                <td style={{ padding: '10px 8px' }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)' }}>Elena Bautista</div>
                  <div style={{ color: 'var(--text3)', fontSize: '11px' }}>F &middot; Purok 5</div>
                </td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>55</td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>Post-stroke recovery</td>
                <td style={{ padding: '10px 8px' }}><span className="status-pill pill-monitoring">Monitoring</span></td>
                <td style={{ padding: '10px 8px', color: 'var(--text3)', fontFamily: "'DM Mono', monospace", fontSize: '11px' }}>08:00 today</td>
                <td style={{ padding: '10px 8px' }}><button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>View</button></td>
              </tr>
              <tr>
                <td style={{ padding: '10px 8px' }}>
                  <div style={{ fontWeight: 500, color: 'var(--text)' }}>Ricardo Padilla</div>
                  <div style={{ color: 'var(--text3)', fontSize: '11px' }}>M &middot; Purok 2</div>
                </td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>81</td>
                <td style={{ padding: '10px 8px', color: 'var(--text2)' }}>COPD, Arthritis</td>
                <td style={{ padding: '10px 8px' }}><span className="status-pill pill-stable">Stable</span></td>
                <td style={{ padding: '10px 8px', color: 'var(--text3)', fontFamily: "'DM Mono', monospace", fontSize: '11px' }}>06:50 today</td>
                <td style={{ padding: '10px 8px' }}><button className="btn" style={{ fontSize: '11px', padding: '4px 10px' }}>View</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
