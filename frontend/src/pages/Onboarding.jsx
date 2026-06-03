import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const STEPS = ['College Name', 'Graduation Year', 'Career Goal'];

export default function Onboarding() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    collegeName: '',
    graduationYear: '',
    careerGoal: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.collegeName || !form.graduationYear || !form.careerGoal) {
      return setError('Please fill in all fields');
    }
    setLoading(true);
    try {
      const res = await api.post('/user/onboarding', form);
      updateUser(res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed');
    } finally {
      setLoading(false);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - 4 + i);

  return (
    <div className="page-center">
      <div className="card">
        <div className="step-indicator">Step 2 of 2</div>
        <h1>Quick Setup</h1>
        <p className="subtitle">Hi {user?.name?.split(' ')[0]}! Just 3 quick questions.</p>

        {error && <div className="error-box">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>College / University Name</label>
            <input
              name="collegeName"
              type="text"
              placeholder="e.g. IIT Bombay"
              value={form.collegeName}
              onChange={handleChange}
              autoFocus
            />
          </div>

          <div className="field">
            <label>Year of Graduation</label>
            <select
              name="graduationYear"
              value={form.graduationYear}
              onChange={handleChange}
            >
              <option value="">Select year</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>What is your career goal?</label>
            <textarea
              name="careerGoal"
              rows={3}
              placeholder="e.g. Become a full-stack developer at a product company"
              value={form.careerGoal}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Saving…' : 'Complete Setup →'}
          </button>
        </form>
      </div>
    </div>
  );
}
