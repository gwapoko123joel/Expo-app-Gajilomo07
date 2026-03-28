
import { PlusIcon } from '../components/Icons';

export default function Media() {
  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Media uploads</div>
          <div className="page-sub">Physical status photos with timestamps</div>
        </div>
        <button className="btn btn-primary">
          <PlusIcon /> Upload image
        </button>
      </div>

      <div className="card">
        <div className="card-title">
          Recent uploads <span className="card-title-sub">Lourdes Dela Cruz</span>
        </div>
        <div className="media-grid">
          <div className="media-thumb">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <div className="media-thumb-label">09:14 today</div>
          </div>
          <div className="media-thumb">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <div className="media-thumb-label">Mar 13</div>
          </div>
          <div className="media-thumb">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <div className="media-thumb-label">Mar 12</div>
          </div>
          <div className="media-thumb">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <div className="media-thumb-label">Mar 11</div>
          </div>
          <div className="media-thumb">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <div className="media-thumb-label">Mar 10</div>
          </div>
          <div className="media-thumb" style={{ border: '0.5px dashed var(--border)', cursor: 'pointer' }}>
            <PlusIcon />
            <div className="media-thumb-label">Add new</div>
          </div>
        </div>
      </div>
    </>
  );
}
