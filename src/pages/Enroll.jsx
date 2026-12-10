import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courses } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Enroll() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isEnrolled } = useAuth();
  const course = courses.find(c => c.id === parseInt(id));
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  if (!course) return <div>Course not found</div>;

  if (isEnrolled(course.id)) {
    return (
      <div className="page-layout">
        <Sidebar />
        <main className="main-content">
          <Topbar title="Course Enrollment" />
          <div style={{ padding: '60px', textAlign: 'center' }}>
            <div style={{ fontSize: '64px' }}>✅</div>
            <h2 style={{ marginTop: '16px' }}>Already Enrolled!</h2>
            <p style={{ color: '#636E72', marginTop: '8px' }}>You are already enrolled in this course.</p>
            <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/my-learning')}>Go to My Learning</button>
          </div>
        </main>
      </div>
    );
  }

  const handleProceed = () => {
    if (!agreed) { setError('Please agree to the terms to proceed.'); return; }
    navigate(`/payment/${course.id}`);
  };

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Course Enrollment" />
        <div style={{ padding: '28px', maxWidth: '700px' }}>
          <div className="card">
            <h2 style={{ marginBottom: '20px', fontSize: '22px', fontWeight: '800' }}>📋 Course Enrollment</h2>

            {/* Course Summary */}
            <div style={{ display: 'flex', gap: '16px', background: '#F7F8FC', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
              <img src={course.image} alt={course.title} style={{ width: '100px', height: '75px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }} />
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{course.title}</h3>
                <p style={{ fontSize: '13px', color: '#636E72', marginBottom: '6px' }}>by {course.instructor}</p>
                <div style={{ display: 'flex', gap: '12px', fontSize: '12px', color: '#636E72' }}>
                  <span>⏱ {course.duration}</span>
                  <span>📖 {course.lessons} lessons</span>
                  <span>📊 {course.level}</span>
                </div>
              </div>
            </div>

            {/* Student Details */}
            <h4 style={{ marginBottom: '12px', fontSize: '15px', fontWeight: '700' }}>Student Information</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: '#F7F8FC', borderRadius: '10px', padding: '14px', marginBottom: '20px' }}>
              <div><span style={{ fontSize: '11px', color: '#B2BEC3', textTransform: 'uppercase', display: 'block' }}>Name</span><strong>{user?.firstName} {user?.lastName}</strong></div>
              <div><span style={{ fontSize: '11px', color: '#B2BEC3', textTransform: 'uppercase', display: 'block' }}>Email</span><strong>{user?.email}</strong></div>
              <div><span style={{ fontSize: '11px', color: '#B2BEC3', textTransform: 'uppercase', display: 'block' }}>Mobile</span><strong>{user?.mobile || 'N/A'}</strong></div>
              <div><span style={{ fontSize: '11px', color: '#B2BEC3', textTransform: 'uppercase', display: 'block' }}>Course Price</span><strong style={{ color: course.price === 0 ? '#00B894' : '#2D3436' }}>{course.price === 0 ? 'Free' : `₹${course.price.toLocaleString()}`}</strong></div>
            </div>

            {/* Eligibility */}
            <div style={{ background: 'rgba(108,92,231,0.06)', borderRadius: '10px', padding: '14px', marginBottom: '20px', borderLeft: '4px solid #6C5CE7' }}>
              <h4 style={{ fontSize: '14px', fontWeight: '700', marginBottom: '6px', color: '#6C5CE7' }}>Eligibility Requirements</h4>
              <p style={{ fontSize: '14px', color: '#636E72' }}>• {course.eligibility}</p>
              <p style={{ fontSize: '14px', color: '#636E72', marginTop: '4px' }}>• Stable internet connection required</p>
            </div>

            {/* Agreement */}
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', cursor: 'pointer', marginBottom: '8px' }}>
              <input type="checkbox" checked={agreed} onChange={e => { setAgreed(e.target.checked); setError(''); }} style={{ marginTop: '3px', width: '16px', height: '16px' }} />
              <span>I confirm that I meet the eligibility requirements and agree to the <span style={{ color: '#6C5CE7', fontWeight: 600 }}>Terms & Conditions</span> of this course enrollment.</span>
            </label>
            {error && <span className="error-msg" style={{ marginBottom: '16px', display: 'block' }}>⚠ {error}</span>}

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button className="btn btn-outline" onClick={() => navigate(`/courses/${id}`)}>← Back to Course</button>
              <button className="btn btn-primary btn-lg" style={{ flex: 1 }} onClick={handleProceed}>
                {course.price === 0 ? '🎉 Enroll for Free' : `Proceed to Payment →`}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
