import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { countries, statesByCountry, citiesByState } from '../data/mockData';
import './Register.css';

const initialForm = {
  firstName: '', middleName: '', lastName: '',
  username: '', email: '', mobile: '', countryCode: '+91',
  dob: '', gender: '', country: 'IN', state: '', city: '',
  pin: '', password: '', confirmPassword: '',
  profilePicture: null, termsAccepted: false,
};

const validate = (name, value, form) => {
  switch (name) {
    case 'firstName':
    case 'lastName':
      if (!value) return 'This field is required.';
      if (value.trim().length < 3) return 'Minimum 3 characters required.';
      if (value.trim().length > 20) return 'Maximum 20 characters allowed.';
      if (!/^[a-zA-Z\s]+$/.test(value)) return 'Only alphabets allowed.';
      return '';
    case 'middleName':
      if (value && value.length > 20) return 'Maximum 20 characters allowed.';
      return '';
    case 'username':
      if (!value) return 'Username is required.';
      if (value.length < 6) return 'Minimum 6 characters required.';
      if (value.length > 15) return 'Maximum 15 characters allowed.';
      if (!/^[a-zA-Z0-9_]+$/.test(value)) return 'Only letters, numbers and _ allowed.';
      return '';
    case 'email':
      if (!value) return 'Email is required.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
      return '';
    case 'mobile':
      if (!value) return 'Mobile number is required.';
      if (!/^\d{10}$/.test(value)) return 'Must be exactly 10 digits.';
      return '';
    case 'dob': {
      if (!value) return 'Date of Birth is required.';
      const age = Math.floor((new Date() - new Date(value)) / (365.25 * 24 * 60 * 60 * 1000));
      if (age < 16) return 'You must be at least 16 years old.';
      return '';
    }
    case 'gender':
      if (!value) return 'Please select a gender.';
      return '';
    case 'country':
      if (!value) return 'Please select a country.';
      return '';
    case 'state':
      if (!value) return 'Please select a state.';
      return '';
    case 'city':
      if (!value) return 'Please select a city.';
      return '';
    case 'pin':
      if (!value) return 'PIN code is required.';
      if (!/^\d{6}$/.test(value)) return 'PIN code must be 6 digits.';
      return '';
    case 'password':
      if (!value) return 'Password is required.';
      if (value.length < 8) return 'Minimum 8 characters required.';
      if (!/[A-Z]/.test(value)) return 'Must include at least one uppercase letter.';
      if (!/[a-z]/.test(value)) return 'Must include at least one lowercase letter.';
      if (!/[0-9]/.test(value)) return 'Must include at least one number.';
      if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value)) return 'Must include at least one special character.';
      return '';
    case 'confirmPassword':
      if (!value) return 'Please confirm your password.';
      if (value !== form.password) return 'Passwords do not match.';
      return '';
    case 'termsAccepted':
      if (!value) return 'You must accept the Terms & Conditions.';
      return '';
    default: return '';
  }
};

const getPasswordStrength = (pwd) => {
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[a-z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^a-zA-Z0-9]/.test(pwd)) score++;
  if (score <= 2) return { label: 'Weak', color: '#D63031', width: '33%' };
  if (score <= 3) return { label: 'Medium', color: '#FDCB6E', width: '66%' };
  return { label: 'Strong', color: '#00B894', width: '100%' };
};

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [captchaChecked, setCaptchaChecked] = useState(false);
  const [captchaError, setCaptchaError] = useState('');
  const [step, setStep] = useState(1);
  const [previewImg, setPreviewImg] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      const file = files[0];
      if (file) {
        if (!['image/jpeg', 'image/png'].includes(file.type)) {
          setErrors(prev => ({ ...prev, profilePicture: 'Only JPG/PNG allowed.' }));
          return;
        }
        if (file.size > 2 * 1024 * 1024) {
          setErrors(prev => ({ ...prev, profilePicture: 'File size must be under 2MB.' }));
          return;
        }
        setPreviewImg(URL.createObjectURL(file));
        setForm(prev => ({ ...prev, profilePicture: file }));
        setErrors(prev => ({ ...prev, profilePicture: '' }));
      }
      return;
    }
    const val = type === 'checkbox' ? checked : value;
    setForm(prev => {
      const updated = { ...prev, [name]: val };
      if (name === 'country') { updated.state = ''; updated.city = ''; }
      if (name === 'state') { updated.city = ''; }
      return updated;
    });
    const err = validate(name, val, { ...form, [name]: val });
    setErrors(prev => ({ ...prev, [name]: err }));
  };

  const validateStep = (s) => {
    const fields = {
      1: ['firstName', 'middleName', 'lastName', 'username'],
      2: ['email', 'mobile', 'dob', 'gender'],
      3: ['country', 'state', 'city', 'pin'],
      4: ['password', 'confirmPassword'],
    };
    const newErrors = {};
    let valid = true;
    fields[s]?.forEach(field => {
      const err = validate(field, form[field], form);
      newErrors[field] = err;
      if (err) valid = false;
    });
    setErrors(prev => ({ ...prev, ...newErrors }));
    return valid;
  };

  const nextStep = () => {
    if (validateStep(step)) setStep(s => s + 1);
  };
  const prevStep = () => setStep(s => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!captchaChecked) { setCaptchaError('Please verify CAPTCHA.'); return; }
    const termsErr = validate('termsAccepted', form.termsAccepted, form);
    if (termsErr) { setErrors(prev => ({ ...prev, termsAccepted: termsErr })); return; }
    if (!validateStep(4)) return;
    register(form);
    setSubmitted(true);
    setTimeout(() => navigate('/dashboard'), 2000);
  };

  const pwStrength = form.password ? getPasswordStrength(form.password) : null;
  const states = form.country ? (statesByCountry[form.country] || []) : [];
  const cities = form.state ? (citiesByState[form.state] || []) : [];

  if (submitted) {
    return (
      <div className="auth-page">
        <div className="auth-card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
          <h2 className="auth-title">Registration Successful!</h2>
          <p className="auth-subtitle">Welcome to EduConnect! Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page register-page">
      <div className="auth-card register-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">E</div>
          <span className="auth-logo-text">EduConnect</span>
        </div>

        {/* Step Indicator */}
        <div className="step-indicator">
          {[1,2,3,4,5].map(s => (
            <React.Fragment key={s}>
              <div className={`step-dot ${s <= step ? 'active' : ''} ${s < step ? 'done' : ''}`}>
                {s < step ? '✓' : s}
              </div>
              {s < 5 && <div className={`step-line ${s < step ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>
        <div className="step-labels">
          {['Personal', 'Contact', 'Address', 'Password', 'Confirm'].map((l, i) => (
            <span key={l} className={`step-label ${i + 1 === step ? 'active' : ''}`}>{l}</span>
          ))}
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {/* STEP 1 — Personal Info */}
          {step === 1 && (
            <div className="step-content">
              <h2 className="auth-title">Personal Information</h2>
              <p className="auth-subtitle">Tell us about yourself</p>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name <span className="required">*</span></label>
                  <input
                    className={`form-control ${errors.firstName ? 'error' : form.firstName ? 'success' : ''}`}
                    name="firstName" value={form.firstName}
                    onChange={handleChange} placeholder="e.g. Rahul"
                  />
                  {errors.firstName && <span className="error-msg">⚠ {errors.firstName}</span>}
                </div>
                <div className="form-group">
                  <label>Middle Name</label>
                  <input
                    className={`form-control ${errors.middleName ? 'error' : ''}`}
                    name="middleName" value={form.middleName}
                    onChange={handleChange} placeholder="Optional"
                  />
                  {errors.middleName && <span className="error-msg">⚠ {errors.middleName}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Last Name <span className="required">*</span></label>
                <input
                  className={`form-control ${errors.lastName ? 'error' : form.lastName ? 'success' : ''}`}
                  name="lastName" value={form.lastName}
                  onChange={handleChange} placeholder="e.g. Das"
                />
                {errors.lastName && <span className="error-msg">⚠ {errors.lastName}</span>}
              </div>
              <div className="form-group">
                <label>Username <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.username ? 'error' : form.username ? 'success' : ''}`}
                    name="username" value={form.username}
                    onChange={handleChange} placeholder="6–15 characters, letters/numbers/_"
                  />
                  <span className="input-icon">👤</span>
                </div>
                {errors.username && <span className="error-msg">⚠ {errors.username}</span>}
              </div>
              {/* Profile Picture */}
              <div className="form-group">
                <label>Profile Picture <span style={{color:'#636E72', fontWeight:'400'}}>(JPG/PNG, max 2MB)</span></label>
                <div className="upload-area">
                  {previewImg
                    ? <img src={previewImg} alt="preview" className="upload-preview" />
                    : <span className="upload-placeholder">📷 Click to upload</span>
                  }
                  <input type="file" accept="image/jpeg,image/png" onChange={handleChange} name="profilePicture" />
                </div>
                {errors.profilePicture && <span className="error-msg">⚠ {errors.profilePicture}</span>}
              </div>
            </div>
          )}

          {/* STEP 2 — Contact Info */}
          {step === 2 && (
            <div className="step-content">
              <h2 className="auth-title">Contact Details</h2>
              <p className="auth-subtitle">Your communication preferences</p>
              <div className="form-group">
                <label>Email Address <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.email ? 'error' : form.email ? 'success' : ''}`}
                    name="email" type="email" value={form.email}
                    onChange={handleChange} placeholder="you@example.com"
                  />
                  <span className="input-icon">✉️</span>
                </div>
                {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
              </div>
              <div className="form-group">
                <label>Mobile Number <span className="required">*</span></label>
                <div className="phone-row">
                  <select className="form-control country-code-select" name="countryCode" value={form.countryCode} onChange={handleChange}>
                    {countries.map(c => (
                      <option key={c.code} value={c.dialCode}>{c.dialCode} {c.code}</option>
                    ))}
                  </select>
                  <input
                    className={`form-control ${errors.mobile ? 'error' : form.mobile ? 'success' : ''}`}
                    name="mobile" type="tel" value={form.mobile}
                    onChange={handleChange} placeholder="10-digit number"
                    maxLength={10}
                  />
                </div>
                {errors.mobile && <span className="error-msg">⚠ {errors.mobile}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Date of Birth <span className="required">*</span></label>
                  <input
                    className={`form-control ${errors.dob ? 'error' : form.dob ? 'success' : ''}`}
                    name="dob" type="date" value={form.dob}
                    onChange={handleChange}
                    max={new Date(new Date().setFullYear(new Date().getFullYear() - 16)).toISOString().split('T')[0]}
                  />
                  {errors.dob && <span className="error-msg">⚠ {errors.dob}</span>}
                </div>
                <div className="form-group">
                  <label>Gender <span className="required">*</span></label>
                  <div className="gender-options">
                    {['male', 'female', 'other'].map(g => (
                      <label key={g} className={`gender-option ${form.gender === g ? 'selected' : ''}`}>
                        <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} />
                        <span>{g === 'male' ? '👨' : g === 'female' ? '👩' : '🧑'}</span>
                        <span style={{ textTransform: 'capitalize' }}>{g}</span>
                      </label>
                    ))}
                  </div>
                  {errors.gender && <span className="error-msg">⚠ {errors.gender}</span>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3 — Address */}
          {step === 3 && (
            <div className="step-content">
              <h2 className="auth-title">Address Information</h2>
              <p className="auth-subtitle">Where are you located?</p>
              <div className="form-group">
                <label>Country <span className="required">*</span></label>
                <select className={`form-control ${errors.country ? 'error' : form.country ? 'success' : ''}`} name="country" value={form.country} onChange={handleChange}>
                  <option value="">Select Country</option>
                  {countries.map(c => <option key={c.code} value={c.code}>{c.name}</option>)}
                </select>
                {errors.country && <span className="error-msg">⚠ {errors.country}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>State <span className="required">*</span></label>
                  <select className={`form-control ${errors.state ? 'error' : form.state ? 'success' : ''}`} name="state" value={form.state} onChange={handleChange} disabled={!form.country}>
                    <option value="">Select State</option>
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.state && <span className="error-msg">⚠ {errors.state}</span>}
                </div>
                <div className="form-group">
                  <label>City <span className="required">*</span></label>
                  <select className={`form-control ${errors.city ? 'error' : form.city ? 'success' : ''}`} name="city" value={form.city} onChange={handleChange} disabled={!form.state}>
                    <option value="">Select City</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  {errors.city && <span className="error-msg">⚠ {errors.city}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>PIN Code <span className="required">*</span></label>
                <input
                  className={`form-control ${errors.pin ? 'error' : form.pin ? 'success' : ''}`}
                  name="pin" value={form.pin}
                  onChange={handleChange} placeholder="6-digit PIN code"
                  maxLength={6}
                />
                {errors.pin && <span className="error-msg">⚠ {errors.pin}</span>}
              </div>
            </div>
          )}

          {/* STEP 4 — Password */}
          {step === 4 && (
            <div className="step-content">
              <h2 className="auth-title">Set Your Password</h2>
              <p className="auth-subtitle">Create a strong password to secure your account</p>
              <div className="form-group">
                <label>Password <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.password ? 'error' : form.password && !errors.password ? 'success' : ''}`}
                    name="password" type={showPassword ? 'text' : 'password'}
                    value={form.password} onChange={handleChange}
                    placeholder="Min 8 chars, upper + lower + number + special"
                  />
                  <span className="input-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? '🙈' : '👁️'}
                  </span>
                </div>
                {form.password && pwStrength && (
                  <div className="password-strength">
                    <div className="strength-bar">
                      <div className="strength-fill" style={{ width: pwStrength.width, background: pwStrength.color }} />
                    </div>
                    <span style={{ color: pwStrength.color, fontSize: '12px', fontWeight: 600 }}>
                      {pwStrength.label}
                    </span>
                  </div>
                )}
                <div className="password-rules">
                  {[
                    { test: form.password?.length >= 8, label: 'Min 8 characters' },
                    { test: /[A-Z]/.test(form.password), label: 'One uppercase letter' },
                    { test: /[a-z]/.test(form.password), label: 'One lowercase letter' },
                    { test: /[0-9]/.test(form.password), label: 'One number' },
                    { test: /[^a-zA-Z0-9]/.test(form.password), label: 'One special character' },
                  ].map(rule => (
                    <div key={rule.label} className={`pwd-rule ${rule.test ? 'pass' : ''}`}>
                      {rule.test ? '✅' : '⬜'} {rule.label}
                    </div>
                  ))}
                </div>
                {errors.password && <span className="error-msg">⚠ {errors.password}</span>}
              </div>
              <div className="form-group">
                <label>Confirm Password <span className="required">*</span></label>
                <div className="input-wrapper">
                  <input
                    className={`form-control ${errors.confirmPassword ? 'error' : form.confirmPassword && !errors.confirmPassword ? 'success' : ''}`}
                    name="confirmPassword" type={showConfirm ? 'text' : 'password'}
                    value={form.confirmPassword} onChange={handleChange}
                    placeholder="Re-enter your password"
                  />
                  <span className="input-icon" onClick={() => setShowConfirm(!showConfirm)}>
                    {showConfirm ? '🙈' : '👁️'}
                  </span>
                </div>
                {errors.confirmPassword && <span className="error-msg">⚠ {errors.confirmPassword}</span>}
              </div>
            </div>
          )}

          {/* STEP 5 — Review & Submit */}
          {step === 5 && (
            <div className="step-content">
              <h2 className="auth-title">Review & Confirm</h2>
              <p className="auth-subtitle">Almost there! Review your details before submitting</p>
              <div className="review-grid">
                <div className="review-item"><span>Name</span><strong>{form.firstName} {form.middleName} {form.lastName}</strong></div>
                <div className="review-item"><span>Username</span><strong>@{form.username}</strong></div>
                <div className="review-item"><span>Email</span><strong>{form.email}</strong></div>
                <div className="review-item"><span>Mobile</span><strong>{form.countryCode} {form.mobile}</strong></div>
                <div className="review-item"><span>DOB</span><strong>{form.dob}</strong></div>
                <div className="review-item"><span>Gender</span><strong style={{ textTransform: 'capitalize' }}>{form.gender}</strong></div>
                <div className="review-item"><span>Location</span><strong>{form.city}, {form.state}, {form.country}</strong></div>
                <div className="review-item"><span>PIN</span><strong>{form.pin}</strong></div>
              </div>

              {/* CAPTCHA */}
              <div className="captcha-box">
                <label className="captcha-label">
                  <input
                    type="checkbox"
                    checked={captchaChecked}
                    onChange={e => { setCaptchaChecked(e.target.checked); if (e.target.checked) setCaptchaError(''); }}
                  />
                  <span>I'm not a robot</span>
                </label>
                <div className="captcha-logo">🤖</div>
                {captchaError && <span className="error-msg" style={{ width: '100%' }}>⚠ {captchaError}</span>}
              </div>

              {/* Terms */}
              <div className="form-group" style={{ marginTop: '12px' }}>
                <label className="checkbox-label">
                  <input type="checkbox" name="termsAccepted" checked={form.termsAccepted} onChange={handleChange} />
                  <span>
                    I agree to the <Link to="/terms" style={{ color: '#6C5CE7', fontWeight: 600 }}>Terms & Conditions</Link> and <Link to="/privacy" style={{ color: '#6C5CE7', fontWeight: 600 }}>Privacy Policy</Link>
                  </span>
                </label>
                {errors.termsAccepted && <span className="error-msg">⚠ {errors.termsAccepted}</span>}
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="step-buttons">
            {step > 1 && (
              <button type="button" className="btn btn-outline" onClick={prevStep}>← Back</button>
            )}
            {step < 5
              ? <button type="button" className="btn btn-primary" onClick={nextStep}>Next →</button>
              : <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }}>🚀 Create Account</button>
            }
          </div>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
