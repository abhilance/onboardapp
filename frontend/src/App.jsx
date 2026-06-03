import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute, { getRedirect } from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

import Signup from './pages/Signup';
import Login from './pages/Login';
import Payment from './pages/Payment';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';

function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <div className="loading">Loading…</div>;
  if (!user) return <Navigate to="/signup" replace />;
  return <Navigate to={getRedirect(user)} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<RootRedirect />} />

          {/* Public auth routes */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Payment — must be logged in, must NOT have paid yet */}
          <Route
            path="/payment"
            element={
              <ProtectedRoute requireAuth requireNotPaid>
                <Payment />
              </ProtectedRoute>
            }
          />

          {/* Onboarding — must be logged in AND paid, but not yet onboarded */}
          <Route
            path="/onboarding"
            element={
              <ProtectedRoute requireAuth requirePaid>
                <Onboarding />
              </ProtectedRoute>
            }
          />

          {/* Dashboard — must be fully onboarded */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute requireAuth requirePaid requireOnboarded>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
