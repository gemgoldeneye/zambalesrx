import { Routes, Route, Navigate } from 'react-router';
import { AppShell } from './components/layout/AppShell';
import Login from './routes/Login';
import PhysicianHome from './routes/PhysicianHome';
import PatientDetail from './routes/PatientDetail';
import PrescribeFlow from './routes/PrescribeFlow';
import RxGenerated from './routes/RxGenerated';
import Facility from './routes/Facility';
import BHW from './routes/BHW';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route element={<AppShell />}>
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<PhysicianHome />} />
        <Route path="/patient/:id" element={<PatientDetail />} />
        <Route path="/prescribe/:patientId" element={<PrescribeFlow />} />
        <Route path="/rx/:rxNumber" element={<RxGenerated />} />
        <Route path="/facility" element={<Facility />} />
        <Route path="/bhw" element={<BHW />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
