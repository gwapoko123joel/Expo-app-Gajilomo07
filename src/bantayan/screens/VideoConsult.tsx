
import { VideoIcon } from '../components/Icons';

export default function VideoConsult() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Video consultation</div>
          <div className="page-sub">Emergency connect &middot; Powered by Jitsi Meet</div>
        </div>
      </div>

      <div className="video-placeholder">
        <div className="video-circle">
          <VideoIcon />
        </div>
        <div className="video-title">Start emergency consultation</div>
        <div className="video-sub">Create a secure video room and invite the attending physician immediately.</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-primary" style={{ fontSize: '13px', padding: '10px 20px' }}>
            <VideoIcon /> Launch room
          </button>
          <button className="btn" style={{ fontSize: '13px', padding: '10px 20px' }}>Schedule</button>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Session history</div>
        
        <div className="report-row">
          <div className="report-icon" style={{ background: 'var(--blue-bg)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#185FA5" strokeWidth="2" style={{ width: '14px', height: '14px' }}>
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" />
            </svg>
          </div>
          <div>
            <div className="report-name">Consult &middot; Lourdes D.</div>
            <div className="report-meta">Mar 10 &middot; 14 min &middot; Dr. Santos</div>
          </div>
          <span className="status-pill pill-stable" style={{ flexShrink: 0 }}>Completed</span>
        </div>
        
        <div className="report-row">
          <div className="report-icon" style={{ background: 'var(--blue-bg)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#185FA5" strokeWidth="2" style={{ width: '14px', height: '14px' }}>
              <polygon points="23 7 16 12 23 17 23 7" />
              <rect x="1" y="5" width="15" height="14" rx="2" />
            </svg>
          </div>
          <div>
            <div className="report-name">Consult &middot; Jose R.</div>
            <div className="report-meta">Mar 7 &middot; 8 min &middot; Dr. Mendoza</div>
          </div>
          <span className="status-pill pill-stable" style={{ flexShrink: 0 }}>Completed</span>
        </div>
      </div>
    </>
  );
}
