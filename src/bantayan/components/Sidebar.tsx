
import { NavLink } from 'react-router-dom';
import { 
  DashboardIcon, PatientsIcon, VitalsIcon, MediaIcon, 
  AlertsIcon, ReportsIcon, VideoIcon, LogsIcon, LogoMark 
} from './Icons';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sb-brand">
        <div className="sb-logo">
          <div className="sb-logo-mark">
            <LogoMark />
          </div>
          <div>
            <div className="sb-title">Bantayan Care</div>
            <div className="sb-sub">Barangay Health Portal</div>
          </div>
        </div>
      </div>
      <div className="sb-nav">
        <div className="sb-section">main</div>
        <NavLink to="/dashboard" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <DashboardIcon /> Dashboard
        </NavLink>
        <NavLink to="/patients" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <PatientsIcon /> Patients
        </NavLink>
        <NavLink to="/vitals" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <VitalsIcon /> Vital records
        </NavLink>
        <NavLink to="/media" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <MediaIcon /> Media uploads
        </NavLink>

        <div className="sb-section">monitoring</div>
        <NavLink to="/alerts" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <AlertsIcon /> Alerts
          <span className="nav-badge">3</span>
        </NavLink>
        <NavLink to="/reports" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <ReportsIcon /> Reports
        </NavLink>
        <NavLink to="/video" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <VideoIcon /> Video consult
        </NavLink>

        <div className="sb-section">logs</div>
        <NavLink to="/logs" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
          <LogsIcon /> Activity log
        </NavLink>
      </div>

      <div className="sb-user">
        <div className="avatar">MR</div>
        <div>
          <div className="sb-user-name">Maria Reyes</div>
          <div className="sb-user-role">Caregiver &middot; CGR-2024-0042</div>
        </div>
      </div>
    </div>
  );
}
