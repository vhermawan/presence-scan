import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import AdminAddStudent from './pages/AdminAddStudent';
import AdminQR from './pages/AdminQR';
import StudentNIM from './pages/StudentNIM';
import StudentScan from './pages/StudentScan';
import PresenceResult from './pages/PresenceResult';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute><AdminDashboard /></ProtectedRoute>
          } />
          <Route path="/admin/add-student" element={
            <ProtectedRoute><AdminAddStudent /></ProtectedRoute>
          } />
          <Route path="/admin/qr" element={
            <ProtectedRoute><AdminQR /></ProtectedRoute>
          } />
          <Route path="/student" element={<StudentNIM />} />
          <Route path="/student/scan" element={<StudentScan />} />
          <Route path="/student/result" element={<PresenceResult />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
