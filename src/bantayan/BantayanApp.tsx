
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import Patients from './screens/Patients';
import Vitals from './screens/Vitals';
import Media from './screens/Media';
import Alerts from './screens/Alerts';
import Reports from './screens/Reports';
import VideoConsult from './screens/VideoConsult';
import ActivityLog from './screens/ActivityLog';

export default function BantayanApp() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<Patients />} />
        <Route path="/vitals" element={<Vitals />} />
        <Route path="/media" element={<Media />} />
        <Route path="/alerts" element={<Alerts />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/video" element={<VideoConsult />} />
        <Route path="/logs" element={<ActivityLog />} />
      </Route>
    </Routes>
  );
}
