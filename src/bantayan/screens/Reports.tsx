
import { ReportsIcon } from '../components/Icons';

export default function Reports() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Reports</div>
          <div className="page-sub">Auto-generate PDF logs per patient</div>
        </div>
        <button className="btn btn-primary">
          <ReportsIcon /> Generate report
        </button>
      </div>

      <div className="grid2">
        <div className="card">
          <div className="card-title">Generated reports</div>
          
          <div className="report-row">
            <div className="report-icon">
              <ReportsIcon />
            </div>
            <div>
              <div className="report-name">Weekly report &middot; Lourdes D.</div>
              <div className="report-meta">Mar 8&ndash;14 &middot; 28 vital records</div>
            </div>
            <div className="report-actions">
              <button className="btn" style={{ fontSize: '11px', padding: '4px 8px' }}>Download</button>
              <button className="btn" style={{ fontSize: '11px', padding: '4px 8px' }}>Email</button>
            </div>
          </div>
          
          <div className="report-row">
            <div className="report-icon">
              <ReportsIcon />
            </div>
            <div>
              <div className="report-name">Daily report &middot; Jose R.</div>
              <div className="report-meta">Mar 14 &middot; 6 vital records</div>
            </div>
            <div className="report-actions">
              <button className="btn" style={{ fontSize: '11px', padding: '4px 8px' }}>Download</button>
              <button className="btn" style={{ fontSize: '11px', padding: '4px 8px' }}>Email</button>
            </div>
          </div>
          
          <div className="report-row">
            <div className="report-icon">
              <ReportsIcon />
            </div>
            <div>
              <div className="report-name">Weekly report &middot; Elena B.</div>
              <div className="report-meta">Mar 8&ndash;14 &middot; 21 vital records</div>
            </div>
            <div className="report-actions">
              <button className="btn" style={{ fontSize: '11px', padding: '4px 8px' }}>Download</button>
              <button className="btn" style={{ fontSize: '11px', padding: '4px 8px' }}>Email</button>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-title">Generate new report</div>
          <div className="form-group">
            <label className="form-label">Patient</label>
            <select className="form-input" style={{ cursor: 'pointer' }} defaultValue="Lourdes Dela Cruz">
              <option>Lourdes Dela Cruz</option>
              <option>Jose Ramos</option>
              <option>Elena Bautista</option>
              <option>Ricardo Padilla</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Report type</label>
            <select className="form-input" style={{ cursor: 'pointer' }} defaultValue="Weekly summary">
              <option>Weekly summary</option>
              <option>Daily log</option>
              <option>Monthly overview</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Email to</label>
            <input className="form-input" type="email" placeholder="doctor@bantayan-rhu.ph" />
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
            <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Generate PDF</button>
            <button className="btn">Preview</button>
          </div>
        </div>
      </div>
    </>
  );
}
