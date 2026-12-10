import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.email) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email format.';
    if (!form.password) newErrors.password = 'Password is required.';
    if (Object.keys(newErrors).length) { setErrors(newErrors); return; }

    setLoading(true);
    setTimeout(() => {
      login(form.email, form.password);
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">E</div>
          <span className="auth-logo-text">EduConnect</span>
        </div>
        <h2 className="auth-title">Welcome Back! 👋</h2>
        <p className="auth-subtitle">Sign in to continue your learning journey</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Email Address <span className="required">*</span></label>
            <div className="input-wrapper">
              <input
                className={`form-control ${errors.email ? 'error' : ''}`}
                name="email" type="email" value={form.email}
                onChange={handleChange} placeholder="you@example.com"
                autoComplete="email"
              />
              <span className="input-icon">✉️</span>
            </div>
            {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Password <span className="required">*</span></label>
            <div className="input-wrapper">
              <input
                className={`form-control ${errors.password ? 'error' : ''}`}
                name="password" type={showPwd ? 'text' : 'password'}
                value={form.password} onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
              <span className="input-icon" onClick={() => setShowPwd(!showPwd)} style={{ cursor: 'pointer' }}>
                {showPwd ? '🙈' : '👁️'}
              </span>
            </div>
            {errors.password && <span className="error-msg">⚠ {errors.password}</span>}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer' }}>
              <input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={handleChange} />
              Remember me
            </label>
            <Link to="/forgot-password" style={{ color: '#6C5CE7', fontSize: '14px', fontWeight: 600 }}>
              Forgot Password?
            </Link>
          </div>

          <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
            {loading ? '⏳ Signing in...' : '🚀 Sign In'}
          </button>
        </form>

        <div className="auth-divider">or continue with</div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-outline w-full" style={{ flex: 1 }}>
            🔵 Google
          </button>
          <button className="btn btn-outline w-full" style={{ flex: 1 }}>
            🔷 GitHub
          </button>
        </div>

        <div className="auth-footer" style={{ marginTop: '24px' }}>
          Don't have an account? <Link to="/register">Create one</Link>
        </div>

        {/* Demo hint */}
        <div style={{ marginTop: '16px', background: '#F7F8FC', borderRadius: '10px', padding: '12px', fontSize: '13px', color: '#636E72', textAlign: 'center' }}>
          💡 Demo: Use any email & password to login
        </div>
      </div>
    </div>
  );
}
