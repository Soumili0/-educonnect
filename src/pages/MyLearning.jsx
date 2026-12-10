import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function MyLearning() {
  const { enrolled, getProgress } = useAuth();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const enrolledData = enrolled.map(e => {
    const course = courses.find(c => c.id === e.courseId);
    const progress = getProgress(e.courseId);
    return { ...e, course, progress };
  }).filter(e => e.course);

  const filtered = enrolledData.filter(e => {
    if (filter === 'inprogress') return e.progress > 0 && e.progress < 100;
    if (filter === 'completed') return e.progress >= 100;
    if (filter === 'notstarted') return e.progress === 0;
    return true;
  });

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="My Learning" />
        <div style={{ padding: '28px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">🎓 My Learning</h1>
              <p className="page-subtitle">{enrolledData.length} courses enrolled</p>
            </div>
            <button className="btn btn-primary" onClick={() => navigate('/courses')}>+ Enroll More</button>
          </div>

          {/* Filter tabs */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'white', padding: '6px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', width: 'fit-content' }}>
            {[['all','All'],['inprogress','In Progress'],['completed','Completed'],['notstarted','Not Started']].map(([val, label]) => (
              <button key={val}
                onClick={() => setFilter(val)}
                style={{
                  padding: '8px 18px', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                  background: filter === val ? '#6C5CE7' : 'none',
                  color: filter === val ? 'white' : '#636E72',
                  transition: 'all 0.2s',
                }}>
                {label}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '16px' }}>
              <div style={{ fontSize: '60px' }}>📭</div>
              <h3 style={{ marginTop: '16px' }}>No courses here</h3>
              <p style={{ color: '#636E72', marginTop: '8px' }}>Start learning by enrolling in a course!</p>
              <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/courses')}>Browse Courses</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {filtered.map(item => (
                <div key={item.id} style={{
                  background: 'white', borderRadius: '14px', padding: '20px',
                  display: 'flex', gap: '20px', alignItems: 'center',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
                  border: '1.5px solid #F0F2FF', cursor: 'pointer',
                  transition: 'all 0.2s',
                }} onClick={() => navigate(`/courses/${item.courseId}`)}>
                  <img src={item.course.image} alt={item.course.title}
                    style={{ width: '110px', height: '80px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#6C5CE7', textTransform: 'uppercase', marginBottom: '4px' }}>{item.course.category}</div>
                        <h3 style={{ fontSize: '16px', fontWeight: '700', marginBottom: '4px' }}>{item.course.title}</h3>
                        <p style={{ fontSize: '13px', color: '#636E72' }}>by {item.course.instructor}</p>
                      </div>
                      <span style={{
                        fontSize: '12px', fontWeight: 700, padding: '4px 12px', borderRadius: '20px',
                        background: item.progress >= 100 ? 'rgba(0,184,148,0.1)' : item.progress > 0 ? 'rgba(108,92,231,0.1)' : 'rgba(178,190,195,0.15)',
                        color: item.progress >= 100 ? '#00B894' : item.progress > 0 ? '#6C5CE7' : '#636E72',
                        flexShrink: 0,
                      }}>
                        {item.progress >= 100 ? '✅ Completed' : item.progress > 0 ? '▶ In Progress' : '⏳ Not Started'}
                      </span>
                    </div>
                    <div style={{ marginTop: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#636E72', marginBottom: '6px' }}>
                        <span>Progress</span><span style={{ fontWeight: 700, color: '#6C5CE7' }}>{item.progress}%</span>
                      </div>
                      <div className="progress-bar-wrapper">
                        <div className="progress-bar-fill" style={{ width: `${item.progress}%` }} />
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '16px', marginTop: '10px', fontSize: '12px', color: '#636E72' }}>
                      <span>⏱ {item.course.duration}</span>
                      <span>📖 {item.course.lessons} lessons</span>
                      <span>📅 Enrolled: {item.startDate}</span>
                    </div>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); navigate(`/courses/${item.courseId}`); }}>
                    {item.progress > 0 ? '▶ Continue' : '▶ Start'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
