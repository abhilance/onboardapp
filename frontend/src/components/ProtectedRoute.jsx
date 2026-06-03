import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * requireAuth   – must be logged in
 * requirePaid   – must have paid
 * requireNotPaid – redirect away if already paid
 * requireOnboarded – must be fully onboarded
 */
export default function ProtectedRoute({
  children,
  requireAuth = false,
  requirePaid = false,
  requireNotPaid = false,
  requireOnboarded = false,
}) {
  const { user, loading } = useAuth();

  if (loading) return <div className="loading">Loading…</div>;

  // Not logged in
  if (requireAuth && !user) return <Navigate to="/login" replace />;

  // Already logged in → redirect away from auth pages
  if (!requireAuth && user && (window.location.pathname === '/login' || window.location.pathname === '/signup')) {
    return <Navigate to={getRedirect(user)} replace />;
  }

  // Must have paid
  if (requirePaid && user && !user.hasPaid) return <Navigate to="/payment" replace />;

  // Already paid → skip payment page
  if (requireNotPaid && user && user.hasPaid) return <Navigate to={getRedirect(user)} replace />;

  // Must be fully onboarded
  if (requireOnboarded && user && !user.isOnboarded) return <Navigate to="/onboarding" replace />;

  return children;
}

export function getRedirect(user) {
  if (!user) return '/login';
  if (!user.hasPaid) return '/payment';
  if (!user.isOnboarded) return '/onboarding';
  return '/dashboard';
}
