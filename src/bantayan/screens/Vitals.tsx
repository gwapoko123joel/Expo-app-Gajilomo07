

export default function Vitals() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Log vital record</div>
          <div className="page-sub">Lourdes Dela Cruz &middot; Patient ID: PAT-0001</div>
        </div>
        <button className="btn">View history</button>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">New vital entry</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div className="form-group">
              <label className="form-label">Blood pressure (mmHg)</label>
              <input className="form-input" defaultValue="158/96" />
            </div>
            <div className="form-group">
              <label className="form-label">Heart rate (bpm)</label>
              <input className="form-input" type="number" defaultValue="104" />
            </div>
            <div className="form-group">
              <label className="form-label">Temperature (&deg;C)</label>
              <input className="form-input" type="number" defaultValue="37.8" step="0.1" />
            </div>
            <div className="form-group">
              <label className="form-label">SpO₂ (%)</label>
              <input className="form-input" type="number" defaultValue="94" />
            </div>
            <div className="form-group">
              <label className="form-label">Blood glucose (mg/dL)</label>
              <input className="form-input" type="number" defaultValue="142" />
            </div>
            <div className="form-group">
              <label className="form-label">Severity</label>
              <select className="form-input" style={{ cursor: 'pointer' }} defaultValue="Critical">
                <option>Critical</option>
                <option>Warning</option>
                <option>Normal</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Physical status notes</label>
            <textarea className="form-input" rows={3} style={{ resize: 'none' }} defaultValue="Patient reports dizziness and headache. BP elevated since morning." />
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
            <button className="btn btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '13px', height: '13px' }}>
                <polyline points="20 6 9 17 4 12" />
              </svg> Save record
            </button>
            <button className="btn">Clear</button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="card">
            <div className="card-title">Recent readings</div>
            <div className="vital-grid">
              <div className="vital-cell">
                <div className="vital-name">last BP</div>
                <div className="vital-val">148<span className="vital-unit">/88</span></div>
                <div className="vital-trend" style={{ color: 'var(--text3)' }}>Yesterday</div>
              </div>
              <div className="vital-cell">
                <div className="vital-name">last HR</div>
                <div className="vital-val">98<span className="vital-unit"> bpm</span></div>
                <div className="vital-trend" style={{ color: 'var(--text3)' }}>Yesterday</div>
              </div>
              <div className="vital-cell">
                <div className="vital-name">avg SpO₂</div>
                <div className="vital-val">95<span className="vital-unit">%</span></div>
                <div className="vital-trend stat-up">7-day avg</div>
              </div>
              <div className="vital-cell">
                <div className="vital-name">glucose</div>
                <div className="vital-val">138<span className="vital-unit"> mg/dL</span></div>
                <div className="vital-trend stat-down">&uarr; Rising</div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-title">Upload status image</div>
            <div style={{ border: '0.5px dashed var(--border)', borderRadius: '8px', padding: '20px', textAlign: 'center', cursor: 'pointer', background: 'var(--surface2)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="var(--text3)" strokeWidth="1.5" style={{ width: '24px', height: '24px', margin: '0 auto 8px', display: 'block' }}>
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <div style={{ fontSize: '12px', color: 'var(--text3)' }}>Drop image or click to upload</div>
              <div style={{ fontSize: '10px', color: 'var(--text3)', marginTop: '4px' }}>PNG, JPG up to 10MB</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
