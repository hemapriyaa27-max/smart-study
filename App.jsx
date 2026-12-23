import { Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SessionForm from './pages/SessionForm';

// TODO: wrap the dashboard and session pages in ProtectedRoute
export default function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Dashboard />} />
      <Route path="/sessions/new" element={<SessionForm />} />
      <Route path="/sessions/:id/edit" element={<SessionForm />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
