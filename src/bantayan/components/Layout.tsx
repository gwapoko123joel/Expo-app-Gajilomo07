import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import '../styles.css';

export default function Layout() {
  const location = useLocation();
  
  // A simple title map mapping path names to page titles.
  const pathTitles: Record<string, string> = {
    '/dashboard': 'Dashboard overview',
    '/patients': 'Patients',
    '/vitals': 'Vital records',
    '/media': 'Media uploads',
    '/alerts': 'Alerts',
    '/reports': 'Reports',
    '/video': 'Video consultation',
    '/logs': 'Activity log',
  };

  const currentTitle = pathTitles[location.pathname] || 'Dashboard overview';

  return (
    <div className="bantayan-app">
      <div className="shell">
        <Sidebar />
        <div className="main">
          <Topbar title={currentTitle} />
          <div className="content">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
