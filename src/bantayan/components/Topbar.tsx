
import { SearchIcon } from './Icons';

export default function Topbar({ title }: { title: string }) {
  return (
    <div className="topbar">
      <div className="topbar-title">{title}</div>
      <div className="topbar-search">
        <SearchIcon />
        <input type="text" placeholder="Search patients..." />
      </div>
      <div className="alert-btn" title="View Alerts">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <div className="alert-dot"></div>
      </div>
      <div className="avatar" style={{ cursor: 'pointer' }}>MR</div>
    </div>
  );
}
