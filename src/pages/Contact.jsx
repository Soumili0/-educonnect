import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', category: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required.';
    if (!form.subject.trim()) e.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.length < 20) e.message = 'Message must be at least 20 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const contacts = [
    { icon: '📧', label: 'Email', value: 'support@educonnect.in' },
    { icon: '📞', label: 'Phone', value: '+91 98765 43210' },
    { icon: '🏢', label: 'Address', value: 'Kolkata, West Bengal, India' },
    { icon: '⏰', label: 'Support Hours', value: 'Mon–Fri, 9AM–6PM IST' },
  ];

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Contact Us" />
        <div style={{ padding: '28px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">💬 Contact Us</h1>
              <p className="page-subtitle">We're here to help. Send us a message!</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'flex-start' }}>
            {/* Form */}
            <div className="card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '40px' }}>
                  <div style={{ fontSize: '64px' }}>✅</div>
                  <h3 style={{ marginTop: '16px', fontSize: '20px', fontWeight: 800 }}>Query Submitted!</h3>
                  <p style={{ color: '#636E72', marginTop: '8px' }}>We'll get back to you within 24 hours.</p>
                  <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setSubmitted(false)}>Submit Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <h3 style={{ marginBottom: '20px' }}>Send a Message</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div className="form-group">
                      <label>Full Name <span className="required">*</span></label>
                      <input className={`form-control ${errors.name ? 'error' : ''}`} value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your name" />
                      {errors.name && <span className="error-msg">⚠ {errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label>Email <span className="required">*</span></label>
                      <input className={`form-control ${errors.email ? 'error' : ''}`} type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="you@example.com" />
                      {errors.email && <span className="error-msg">⚠ {errors.email}</span>}
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                    <div className="form-group">
                      <label>Category</label>
                      <select className="form-control" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                        <option value="">Select a topic</option>
                        <option>Course Inquiry</option>
                        <option>Payment Issue</option>
                        <option>Technical Problem</option>
                        <option>Certificate Request</option>
                        <option>General Feedback</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Subject <span className="required">*</span></label>
                      <input className={`form-control ${errors.subject ? 'error' : ''}`} value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} placeholder="Brief subject" />
                      {errors.subject && <span className="error-msg">⚠ {errors.subject}</span>}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Message <span className="required">*</span></label>
                    <textarea className={`form-control ${errors.message ? 'error' : ''}`} rows={5} value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="Describe your query in detail (min 20 characters)..." />
                    <span style={{ fontSize: '12px', color: form.message.length < 20 ? '#B2BEC3' : '#00B894' }}>{form.message.length}/20 min chars</span>
                    {errors.message && <span className="error-msg">⚠ {errors.message}</span>}
                  </div>
                  <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '8px' }}>📤 Submit Query</button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {contacts.map(c => (
                <div key={c.label} className="card" style={{ display: 'flex', gap: '14px', alignItems: 'center', padding: '18px 20px' }}>
                  <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(108,92,231,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: '12px', color: '#B2BEC3', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.5px' }}>{c.label}</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3436', marginTop: '2px' }}>{c.value}</div>
                  </div>
                </div>
              ))}
              <div className="card" style={{ background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', color: 'white' }}>
                <div style={{ fontSize: '28px', marginBottom: '10px' }}>💡</div>
                <h4 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '6px' }}>FAQ – Quick Help</h4>
                <p style={{ fontSize: '13px', opacity: 0.85 }}>Check our FAQ section for instant answers to common questions about courses, payments, and certificates.</p>
                <button className="btn" style={{ background: 'rgba(255,255,255,0.2)', color: 'white', marginTop: '12px', border: '1.5px solid rgba(255,255,255,0.4)' }}>View FAQ →</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
