import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './Profile.css';

export default function Profile() {
  const { user, updateUser, enrolled } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...user });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateUser(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const fields = [
    { label: 'First Name', key: 'firstName' },
    { label: 'Last Name', key: 'lastName' },
    { label: 'Username', key: 'username' },
    { label: 'Email', key: 'email' },
    { label: 'Mobile', key: 'mobile' },
    { label: 'Date of Birth', key: 'dob', type: 'date' },
    { label: 'City', key: 'city' },
    { label: 'State', key: 'state' },
    { label: 'Bio', key: 'bio', multiline: true },
  ];

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="My Profile" />
        <div className="profile-content">
          {saved && <div className="save-toast">✅ Profile updated successfully!</div>}

          {/* Profile Header */}
          <div className="profile-header-card card">
            <div className="profile-cover" />
            <div className="profile-header-body">
              <div className="profile-avatar-wrap">
                <div className="profile-avatar-big">
                  {user?.avatar ? <img src={user.avatar} alt="avatar" /> : <span>{user?.firstName?.[0]}{user?.lastName?.[0]}</span>}
                </div>
                <button className="avatar-edit-btn">📷</button>
              </div>
              <div className="profile-header-info">
                <h2>{user?.firstName} {user?.lastName}</h2>
                <p>@{user?.username} · Student</p>
                <p style={{ fontSize: '13px', color: '#636E72', marginTop: '4px' }}>{user?.bio || 'No bio added yet.'}</p>
                <div className="profile-badges">
                  <span className="badge badge-primary">🏆 {user?.level || 'Level 12'}</span>
                  <span className="badge badge-success">✅ Verified</span>
                  <span className="badge badge-warning">🔥 {user?.streak || 7} Day Streak</span>
                </div>
              </div>
              <button className={`btn ${editing ? 'btn-outline' : 'btn-primary'}`} onClick={() => editing ? handleSave() : setEditing(true)}>
                {editing ? '💾 Save Changes' : '✏️ Edit Profile'}
              </button>
            </div>
            <div className="profile-quick-stats">
              <div className="pqs-item"><strong>{enrolled.length}</strong><span>Courses</span></div>
              <div className="pqs-item"><strong>126</strong><span>Lessons</span></div>
              <div className="pqs-item"><strong>{user?.hoursLearned || 48}h</strong><span>Hours</span></div>
              <div className="pqs-item"><strong>2</strong><span>Certificates</span></div>
            </div>
          </div>

          <div className="profile-grid">
            {/* Personal Info */}
            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>📋 Personal Information</h3>
              <div className="profile-fields-grid">
                {fields.map(f => (
                  <div className="form-group" key={f.key} style={f.multiline ? { gridColumn: '1 / -1' } : {}}>
                    <label>{f.label}</label>
                    {editing ? (
                      f.multiline
                        ? <textarea className="form-control" rows={3} value={form[f.key] || ''} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                        : <input className="form-control" type={f.type || 'text'} value={form[f.key] || ''} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))} />
                    ) : (
                      <div className="profile-field-value">{user?.[f.key] || <span style={{ color: '#B2BEC3' }}>Not provided</span>}</div>
                    )}
                  </div>
                ))}
              </div>
              {editing && (
                <div style={{ display: 'flex', gap: '10px', marginTop: '12px' }}>
                  <button className="btn btn-primary" onClick={handleSave}>💾 Save Changes</button>
                  <button className="btn btn-outline" onClick={() => { setEditing(false); setForm({ ...user }); }}>Cancel</button>
                </div>
              )}
            </div>

            {/* Academic */}
            <div className="card">
              <h3 style={{ marginBottom: '20px' }}>🎓 Academic Details</h3>
              <div className="academic-stats">
                {[
                  { label: 'Overall Progress', value: '68%', color: '#6C5CE7', icon: '📈' },
                  { label: 'Courses Enrolled', value: enrolled.length, color: '#00CEC9', icon: '📚' },
                  { label: 'Certificates Earned', value: 2, color: '#FDCB6E', icon: '🏆' },
                  { label: 'Hours Learned', value: `${user?.hoursLearned || 48}h`, color: '#E17055', icon: '⏱' },
                  { label: 'Lessons Done', value: 126, color: '#00B894', icon: '✅' },
                  { label: 'Quiz Score Avg', value: '82%', color: '#FD79A8', icon: '📝' },
                ].map(item => (
                  <div key={item.label} className="acad-stat">
                    <div className="acad-stat-icon" style={{ color: item.color }}>{item.icon}</div>
                    <div>
                      <div style={{ fontWeight: '800', fontSize: '18px', color: '#2D3436' }}>{item.value}</div>
                      <div style={{ fontSize: '12px', color: '#636E72' }}>{item.label}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: '20px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#636E72', marginBottom: '10px' }}>OVERALL PROGRESS</div>
                <div className="progress-bar-wrapper">
                  <div className="progress-bar-fill" style={{ width: '68%' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#B2BEC3', marginTop: '6px' }}>
                  <span>0%</span><span style={{ color: '#6C5CE7', fontWeight: 700 }}>68% Completed</span><span>100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
