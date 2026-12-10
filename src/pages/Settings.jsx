import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Settings() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('account');
  const [pwForm, setPwForm] = useState({ current: '', newPwd: '', confirm: '' });
  const [pwErrors, setPwErrors] = useState({});
  const [pwSuccess, setPwSuccess] = useState('');
  const [showPw, setShowPw] = useState({ current: false, new: false, confirm: false });
  const [notifSettings, setNotifSettings] = useState({ email: true, sms: false, push: true, enrollment: true, payment: true, reminders: true, offers: false });
  const [privSettings, setPrivSettings] = useState({ profilePublic: true, showProgress: true, showCourses: false });
  const [saved, setSaved] = useState('');

  const validatePw = () => {
    const e = {};
    if (!pwForm.current) e.current = 'Enter current password.';
    if (pwForm.newPwd.length < 8) e.newPwd = 'Minimum 8 characters.';
    if (!/[A-Z]/.test(pwForm.newPwd)) e.newPwd = 'Need uppercase letter.';
    if (pwForm.newPwd !== pwForm.confirm) e.confirm = 'Passwords do not match.';
    setPwErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePwChange = e => {
    e.preventDefault();
    if (validatePw()) {
      setPwSuccess('✅ Password changed successfully!');
      setPwForm({ current: '', newPwd: '', confirm: '' });
      setTimeout(() => setPwSuccess(''), 3000);
    }
  };

  const saveSettings = (msg) => {
    setSaved(msg);
    setTimeout(() => setSaved(''), 2500);
  };

  const sections = [
    { id: 'account', icon: '👤', label: 'Account' },
    { id: 'password', icon: '🔒', label: 'Change Password' },
    { id: 'notifications', icon: '🔔', label: 'Notifications' },
    { id: 'privacy', icon: '🛡️', label: 'Privacy' },
    { id: 'danger', icon: '⚠️', label: 'Danger Zone' },
  ];

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Settings" />
        <div style={{ padding: '28px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">⚙️ Settings</h1>
              <p className="page-subtitle">Manage your account preferences</p>
            </div>
          </div>
          {saved && <div style={{ position: 'fixed', top: '80px', right: '24px', background: '#00B894', color: 'white', padding: '12px 20px', borderRadius: '10px', fontWeight: 600, fontSize: '14px', zIndex: 999, boxShadow: '0 4px 20px rgba(0,184,148,0.3)' }}>{saved}</div>}

          <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: '24px', alignItems: 'flex-start' }}>
            {/* Nav */}
            <div className="card" style={{ padding: '10px' }}>
              {sections.map(s => (
                <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  width: '100%', padding: '12px 14px', border: 'none', borderRadius: '10px',
                  background: activeSection === s.id ? 'rgba(108,92,231,0.1)' : 'none',
                  color: activeSection === s.id ? '#6C5CE7' : '#636E72',
                  fontWeight: activeSection === s.id ? 700 : 500,
                  cursor: 'pointer', fontSize: '14px', textAlign: 'left',
                  marginBottom: '2px', transition: 'all 0.2s',
                }}>
                  <span>{s.icon}</span> {s.label}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="card">
              {/* Account */}
              {activeSection === 'account' && (
                <div>
                  <h3 style={{ marginBottom: '20px' }}>👤 Account Settings</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    {[['First Name','firstName'],['Last Name','lastName'],['Username','username'],['Email','email'],['Mobile','mobile']].map(([label, key]) => (
                      <div className="form-group" key={key}>
                        <label>{label}</label>
                        <input className="form-control" defaultValue={user?.[key] || ''} onBlur={e => updateUser({ [key]: e.target.value })} />
                      </div>
                    ))}
                    <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                      <label>Bio</label>
                      <textarea className="form-control" rows={3} defaultValue={user?.bio || ''} onBlur={e => updateUser({ bio: e.target.value })} placeholder="Tell us about yourself..." />
                    </div>
                  </div>
                  <button className="btn btn-primary" onClick={() => saveSettings('✅ Account settings saved!')}>Save Changes</button>
                </div>
              )}

              {/* Password */}
              {activeSection === 'password' && (
                <div>
                  <h3 style={{ marginBottom: '20px' }}>🔒 Change Password</h3>
                  {pwSuccess && <div style={{ background: 'rgba(0,184,148,0.1)', color: '#00B894', padding: '12px', borderRadius: '10px', marginBottom: '16px', fontWeight: 600 }}>{pwSuccess}</div>}
                  <form onSubmit={handlePwChange} noValidate>
                    {[
                      { label: 'Current Password', key: 'current', field: 'current' },
                      { label: 'New Password', key: 'newPwd', field: 'new' },
                      { label: 'Confirm New Password', key: 'confirm', field: 'confirm' },
                    ].map(({ label, key, field }) => (
                      <div className="form-group" key={key}>
                        <label>{label}</label>
                        <div className="input-wrapper">
                          <input
                            className={`form-control ${pwErrors[key] ? 'error' : ''}`}
                            type={showPw[field] ? 'text' : 'password'}
                            value={pwForm[key]}
                            onChange={e => { setPwForm(p => ({ ...p, [key]: e.target.value })); setPwErrors(p => ({ ...p, [key]: '' })); }}
                          />
                          <span className="input-icon" onClick={() => setShowPw(p => ({ ...p, [field]: !p[field] }))} style={{ cursor: 'pointer' }}>
                            {showPw[field] ? '🙈' : '👁️'}
                          </span>
                        </div>
                        {pwErrors[key] && <span className="error-msg">⚠ {pwErrors[key]}</span>}
                      </div>
                    ))}
                    <div style={{ background: '#F7F8FC', borderRadius: '10px', padding: '14px', marginBottom: '16px' }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#636E72', marginBottom: '8px' }}>PASSWORD REQUIREMENTS</div>
                      {['Minimum 8 characters', 'At least one uppercase letter', 'At least one lowercase letter', 'At least one number', 'At least one special character'].map(req => (
                        <div key={req} style={{ fontSize: '13px', color: '#636E72', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                          <span>•</span> {req}
                        </div>
                      ))}
                    </div>
                    <button type="submit" className="btn btn-primary">🔒 Update Password</button>
                  </form>
                </div>
              )}

              {/* Notifications */}
              {activeSection === 'notifications' && (
                <div>
                  <h3 style={{ marginBottom: '20px' }}>🔔 Notification Preferences</h3>
                  {[
                    { section: 'Channels', items: [['email', 'Email Notifications', 'Get updates via email'],['sms', 'SMS Notifications', 'Get updates via SMS'],['push', 'Push Notifications', 'Browser push alerts']] },
                    { section: 'Types', items: [['enrollment', 'Course Enrollment', 'When you enroll in a course'],['payment', 'Payment Alerts', 'Payment confirmations & receipts'],['reminders', 'Class Reminders', 'Upcoming class notifications'],['offers', 'Offers & Promotions', 'Discounts and special offers']] },
                  ].map(({ section, items }) => (
                    <div key={section} style={{ marginBottom: '24px' }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#B2BEC3', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.5px' }}>{section}</div>
                      {items.map(([key, label, desc]) => (
                        <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F0F2FF' }}>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: '14px' }}>{label}</div>
                            <div style={{ fontSize: '12px', color: '#636E72' }}>{desc}</div>
                          </div>
                          <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px' }}>
                            <input type="checkbox" checked={notifSettings[key]} onChange={e => setNotifSettings(p => ({ ...p, [key]: e.target.checked }))} style={{ display: 'none' }} />
                            <div onClick={() => setNotifSettings(p => ({ ...p, [key]: !p[key] }))} style={{ position: 'absolute', inset: 0, borderRadius: '12px', background: notifSettings[key] ? '#6C5CE7' : '#E2E8F0', cursor: 'pointer', transition: 'background 0.2s' }}>
                              <div style={{ position: 'absolute', width: '18px', height: '18px', borderRadius: '50%', background: 'white', top: '3px', left: notifSettings[key] ? '23px' : '3px', transition: 'left 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
                            </div>
                          </label>
                        </div>
                      ))}
                    </div>
                  ))}
                  <button className="btn btn-primary" onClick={() => saveSettings('✅ Notification settings saved!')}>Save Preferences</button>
                </div>
              )}

              {/* Privacy */}
              {activeSection === 'privacy' && (
                <div>
                  <h3 style={{ marginBottom: '20px' }}>🛡️ Privacy Settings</h3>
                  {[['profilePublic', 'Public Profile', 'Allow others to view your profile'],['showProgress', 'Show Progress', 'Display learning progress on profile'],['showCourses', 'Show Enrolled Courses', 'Display enrolled courses publicly']].map(([key, label, desc]) => (
                    <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 0', borderBottom: '1px solid #F0F2FF' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '14px' }}>{label}</div>
                        <div style={{ fontSize: '12px', color: '#636E72' }}>{desc}</div>
                      </div>
                      <div onClick={() => setPrivSettings(p => ({ ...p, [key]: !p[key] }))} style={{ width: '44px', height: '24px', borderRadius: '12px', background: privSettings[key] ? '#6C5CE7' : '#E2E8F0', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' }}>
                        <div style={{ position: 'absolute', width: '18px', height: '18px', borderRadius: '50%', background: 'white', top: '3px', left: privSettings[key] ? '23px' : '3px', transition: 'left 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }} />
                      </div>
                    </div>
                  ))}
                  <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => saveSettings('✅ Privacy settings saved!')}>Save Settings</button>
                </div>
              )}

              {/* Danger Zone */}
              {activeSection === 'danger' && (
                <div>
                  <h3 style={{ marginBottom: '20px', color: '#D63031' }}>⚠️ Danger Zone</h3>
                  <div style={{ border: '2px solid #FFE0E0', borderRadius: '12px', padding: '20px', marginBottom: '16px' }}>
                    <h4 style={{ marginBottom: '8px' }}>Logout from all devices</h4>
                    <p style={{ fontSize: '14px', color: '#636E72', marginBottom: '12px' }}>This will log you out from all active sessions.</p>
                    <button className="btn btn-outline" style={{ borderColor: '#E17055', color: '#E17055' }} onClick={() => { logout(); navigate('/login'); }}>🚪 Logout</button>
                  </div>
                  <div style={{ border: '2px solid #FFE0E0', borderRadius: '12px', padding: '20px' }}>
                    <h4 style={{ marginBottom: '8px', color: '#D63031' }}>Delete Account</h4>
                    <p style={{ fontSize: '14px', color: '#636E72', marginBottom: '12px' }}>This action is permanent and cannot be undone. All your data will be deleted.</p>
                    <button className="btn btn-danger">🗑️ Delete My Account</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
