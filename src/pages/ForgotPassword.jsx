import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1=email, 2=otp, 3=new password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (!email) { setErrors({ email: 'Email is required.' }); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErrors({ email: 'Invalid email format.' }); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(2); }, 1500);
  };

  const handleOtpChange = (i, val) => {
    if (!/^\d*$/.test(val)) return;
    const updated = [...otp];
    updated[i] = val.slice(-1);
    setOtp(updated);
    if (val && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp.join('').length < 6) { setErrors({ otp: 'Please enter all 6 digits.' }); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(3); }, 1000);
  };

  const handleResetSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (newPwd.length < 8) errs.newPwd = 'Minimum 8 characters required.';
    if (newPwd !== confirmPwd) errs.confirmPwd = 'Passwords do not match.';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); setStep(4); }, 1500);
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-icon">E</div>
          <span className="auth-logo-text">EduConnect</span>
        </div>

        {/* Step 1 - Email */}
        {step === 1 && (
          <>
            <h2 className="auth-title">Forgot Password? 🔒</h2>
            <p className="auth-subtitle">Enter your registered email to receive a verification code</p>
            <form onSubmit={handleEmailSubmit} noValidate>
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.email ? 'error' : ''}`}
                    type="email" value={email}
                    onChange={e => { setEmail(e.target.value); setErrors({}); }}
                    placeholder="you@example.com"
                  />
                  <span className="input-icon">✉️</span>
                </div>
                {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
                {loading ? '⏳ Sending OTP...' : '📧 Send Verification Code'}
              </button>
            </form>
          </>
        )}

        {/* Step 2 - OTP */}
        {step === 2 && (
          <>
            <h2 className="auth-title">Enter Verification Code 📱</h2>
            <p className="auth-subtitle">We sent a 6-digit OTP to <strong>{email}</strong></p>
            <form onSubmit={handleOtpSubmit} noValidate>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', margin: '28px 0' }}>
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={e => handleOtpChange(i, e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Backspace' && !digit && i > 0)
                        document.getElementById(`otp-${i - 1}`)?.focus();
                    }}
                    style={{
                      width: '48px', height: '52px', textAlign: 'center',
                      fontSize: '22px', fontWeight: '700',
                      border: `2px solid ${digit ? '#6C5CE7' : '#E2E8F0'}`,
                      borderRadius: '12px', outline: 'none',
                      transition: 'border-color 0.2s',
                    }}
                  />
                ))}
              </div>
              {errors.otp && <p className="error-msg" style={{ textAlign: 'center' }}>⚠ {errors.otp}</p>}
              <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
                {loading ? '⏳ Verifying...' : '✅ Verify Code'}
              </button>
              <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px', color: '#636E72' }}>
                Didn't receive? <button type="button" style={{ color: '#6C5CE7', background: 'none', border: 'none', fontWeight: 600, cursor: 'pointer' }}>Resend OTP</button>
              </p>
            </form>
          </>
        )}

        {/* Step 3 - New Password */}
        {step === 3 && (
          <>
            <h2 className="auth-title">Set New Password 🔑</h2>
            <p className="auth-subtitle">Create a strong new password for your account</p>
            <form onSubmit={handleResetSubmit} noValidate>
              <div className="form-group">
                <label>New Password</label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.newPwd ? 'error' : ''}`}
                    type={showPwd ? 'text' : 'password'} value={newPwd}
                    onChange={e => { setNewPwd(e.target.value); setErrors({}); }}
                    placeholder="Min 8 characters"
                  />
                  <span className="input-icon" onClick={() => setShowPwd(!showPwd)}>
                    {showPwd ? '🙈' : '👁️'}
                  </span>
                </div>
                {errors.newPwd && <span className="error-msg">⚠ {errors.newPwd}</span>}
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.confirmPwd ? 'error' : confirmPwd && confirmPwd === newPwd ? 'success' : ''}`}
                    type="password" value={confirmPwd}
                    onChange={e => { setConfirmPwd(e.target.value); setErrors({}); }}
                    placeholder="Re-enter new password"
                  />
                  <span className="input-icon">🔒</span>
                </div>
                {errors.confirmPwd && <span className="error-msg">⚠ {errors.confirmPwd}</span>}
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full" disabled={loading}>
                {loading ? '⏳ Resetting...' : '🔑 Reset Password'}
              </button>
            </form>
          </>
        )}

        {/* Step 4 - Success */}
        {step === 4 && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '64px', marginBottom: '20px' }}>✅</div>
            <h2 className="auth-title">Password Reset Successful!</h2>
            <p className="auth-subtitle">Your password has been updated. You can now login with your new password.</p>
            <Link to="/login" className="btn btn-primary btn-lg" style={{ display: 'block', marginTop: '24px' }}>
              Go to Login →
            </Link>
          </div>
        )}

        {step < 4 && (
          <div className="auth-footer">
            <Link to="/login">← Back to Login</Link>
          </div>
        )}
      </div>
    </div>
  );
}
