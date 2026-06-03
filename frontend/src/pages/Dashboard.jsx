import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="page-center">
      <div className="card dashboard-card">
        <div className="welcome-badge">🎉 Welcome aboard!</div>
        <h1>Hey, {user.name}!</h1>
        <p className="subtitle">Your account is all set up. Here's what we know about you:</p>

        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Email</span>
            <span className="info-value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">College</span>
            <span className="info-value">{user.onboarding?.collegeName || '—'}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Graduation Year</span>
            <span className="info-value">{user.onboarding?.graduationYear || '—'}</span>
          </div>
          <div className="info-item full-width">
            <span className="info-label">Career Goal</span>
            <span className="info-value">{user.onboarding?.careerGoal || '—'}</span>
          </div>
        </div>

        <div className="status-row">
          <span className="badge badge-paid">✓ Payment Complete</span>
          <span className="badge badge-onboarded">✓ Profile Complete</span>
        </div>

        <button className="btn-secondary" onClick={handleLogout}>
          Log Out
        </button>
      </div>
    </div>
  );
}
