import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

export default function Payment() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePay = async () => {
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/user/pay');
      updateUser(res.data.user);
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-center">
      <div className="card">
        <div className="plan-badge">Pro Plan</div>
        <h1>Complete Your Purchase</h1>
        <p className="subtitle">One-time access fee — no hidden charges</p>

        <div className="price-box">
          <span className="currency">₹</span>
          <span className="amount">4,999</span>
          <span className="period">one-time</span>
        </div>

        <ul className="feature-list">
          <li>✓ Full course access</li>
          <li>✓ Career guidance sessions</li>
          <li>✓ Placement support</li>
          <li>✓ Community access</li>
        </ul>

        {error && <div className="error-box">{error}</div>}

        <button className="btn-primary btn-pay" onClick={handlePay} disabled={loading}>
          {loading ? 'Processing…' : 'Pay ₹4,999'}
        </button>

        <p className="secure-note">🔒 Secure checkout · No real money will be charged</p>
      </div>
    </div>
  );
}
