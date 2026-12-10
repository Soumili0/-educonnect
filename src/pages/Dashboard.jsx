import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { courses, progressData } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './Dashboard.css';

export default function Dashboard() {
  const { user, enrolled, getProgress } = useAuth();
  const navigate = useNavigate();

  const enrolledCourseData = enrolled.map(e => {
    const course = courses.find(c => c.id === e.courseId);
    return { ...e, course };
  }).filter(e => e.course);

  const stats = [
    { label: 'Courses Enrolled', value: enrolled.length, icon: '📚', color: '#6C5CE7', bg: 'rgba(108,92,231,0.1)' },
    { label: 'Hours Learned', value: `${user?.hoursLearned || 48}h`, icon: '⏱', color: '#00CEC9', bg: 'rgba(0,206,201,0.1)' },
    { label: 'Certificates', value: 2, icon: '🏆', color: '#FDCB6E', bg: 'rgba(253,203,110,0.2)' },
    { label: 'Day Streak', value: `${user?.streak || 7} 🔥`, icon: '⚡', color: '#E17055', bg: 'rgba(225,112,85,0.1)' },
  ];

  const upcoming = [
    { id: 1, title: 'React Hooks Deep Dive', time: '10:00 AM - 11:30 AM', type: 'Live', subject: 'React' },
    { id: 2, title: 'Data Structures Quiz', time: '01:00 PM - 02:00 PM', type: 'Quiz', subject: 'DSA' },
    { id: 3, title: 'Read Chapter 4 – ML', time: '03:30 PM - 04:30 PM', type: 'Self Study', subject: 'ML' },
  ];

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Dashboard" />
        <div className="dashboard-content">

          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div className="welcome-text">
              <h2>Good morning, {user?.firstName}! 👋</h2>
              <p>Let's continue your learning journey. You're doing great!</p>
            </div>
            <div className="welcome-stats">
              <div className="banner-stat">
                <span className="banner-stat-num">68%</span>
                <span className="banner-stat-label">Overall Progress</span>
              </div>
              <div className="banner-progress-ring">
                <svg viewBox="0 0 80 80" width="80" height="80">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="8"/>
                  <circle cx="40" cy="40" r="34" fill="none" stroke="white" strokeWidth="8"
                    strokeDasharray="213.6" strokeDashoffset="68.4" strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                  />
                </svg>
                <span>68%</span>
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div className="stats-grid">
            {stats.map(stat => (
              <div className="stat-card" key={stat.label} style={{ borderLeft: `4px solid ${stat.color}` }}>
                <div className="stat-icon" style={{ background: stat.bg, color: stat.color }}>{stat.icon}</div>
                <div className="stat-info">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="dashboard-grid">
            {/* Left Column */}
            <div className="dashboard-left">
              {/* Continue Learning */}
              <div className="card">
                <div className="section-header">
                  <h3>Continue Learning</h3>
                  <button className="view-all-btn" onClick={() => navigate('/my-learning')}>View All →</button>
                </div>
                <div className="tabs-row">
                  <button className="tab active">All</button>
                  <button className="tab">In Progress</button>
                  <button className="tab">Completed</button>
                </div>
                <div className="continue-courses">
                  {enrolledCourseData.slice(0, 3).map(item => {
                    const prog = getProgress(item.courseId);
                    return (
                      <div key={item.id} className="continue-course-card" onClick={() => navigate(`/courses/${item.courseId}`)}>
                        <img src={item.course.image} alt={item.course.title} className="continue-course-img" />
                        <div className="continue-course-info">
                          <div className="continue-course-tag">{item.course.category}</div>
                          <h4>{item.course.title}</h4>
                          <p>{item.course.instructor}</p>
                          <div className="continue-progress">
                            <div className="progress-bar-wrapper">
                              <div className="progress-bar-fill" style={{ width: `${prog}%` }} />
                            </div>
                            <span>{prog}%</span>
                          </div>
                          <div className="continue-actions">
                            <span>{item.course.lessons} lessons</span>
                            <button className="btn btn-primary btn-sm">
                              {prog > 0 ? '▶ Continue' : '▶ Start'}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Progress Chart */}
              <div className="card" style={{ marginTop: '20px' }}>
                <div className="section-header">
                  <h3>Academic Progress</h3>
                  <select style={{ border: '1.5px solid #E2E8F0', borderRadius: '8px', padding: '6px 12px', fontSize: '13px', outline: 'none' }}>
                    <option>Monthly Progress</option>
                    <option>Weekly Progress</option>
                  </select>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={progressData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6C5CE7" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#6C5CE7" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorAss" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00CEC9" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#00CEC9" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F0F2FF" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#B2BEC3' }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: '#B2BEC3' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                    <Legend iconType="circle" iconSize={8} />
                    <Area type="monotone" dataKey="score" stroke="#6C5CE7" fill="url(#colorScore)" strokeWidth={2.5} name="Exam Score" dot={{ r: 4, fill: '#6C5CE7' }} />
                    <Area type="monotone" dataKey="assignments" stroke="#00CEC9" fill="url(#colorAss)" strokeWidth={2.5} name="Assignments" dot={{ r: 4, fill: '#00CEC9' }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Column */}
            <div className="dashboard-right">
              {/* Profile Card */}
              <div className="card profile-mini-card">
                <div className="profile-mini-avatar">
                  {user?.avatar
                    ? <img src={user.avatar} alt="avatar" />
                    : <span>{user?.firstName?.[0]}{user?.lastName?.[0]}</span>
                  }
                  <span className="online-dot-green" />
                </div>
                <h4>{user?.firstName} {user?.lastName}</h4>
                <p style={{ color: '#636E72', fontSize: '13px' }}>@{user?.username}</p>
                <div className="profile-mini-badge">{user?.level || 'Level 12'}</div>
                <div className="profile-mini-stats">
                  <div><strong>{enrolled.length}</strong><span>Enrolled</span></div>
                  <div><strong>126</strong><span>Completed</span></div>
                  <div><strong>{user?.streak || 7}</strong><span>Streak</span></div>
                </div>
              </div>

              {/* Today's Plan */}
              <div className="card" style={{ marginTop: '16px' }}>
                <div className="section-header">
                  <h3>Today's Plan</h3>
                  <button className="view-all-btn">+ Add</button>
                </div>
                <div className="today-plan">
                  {upcoming.map(item => (
                    <div key={item.id} className="plan-item">
                      <input type="checkbox" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <div>
                        <div className="plan-title">{item.title}</div>
                        <div className="plan-meta">{item.time} · <span className={`plan-type ${item.type === 'Live' ? 'live' : item.type === 'Quiz' ? 'quiz' : ''}`}>{item.type}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Classes */}
              <div className="card" style={{ marginTop: '16px' }}>
                <div className="section-header">
                  <h3>Upcoming Classes</h3>
                </div>
                <div className="upcoming-classes">
                  <div className="upcoming-class">
                    <div className="class-time">07:30</div>
                    <div className="class-info">
                      <div className="class-name">Mathematics</div>
                      <div className="class-mode">🌐 Online · Zoom</div>
                    </div>
                  </div>
                  <div className="upcoming-class">
                    <div className="class-time">09:30</div>
                    <div className="class-info">
                      <div className="class-name">Biology</div>
                      <div className="class-mode">🏫 Hybrid · Lab</div>
                    </div>
                  </div>
                  <div className="upcoming-class">
                    <div className="class-time">11:30</div>
                    <div className="class-info">
                      <div className="class-name">Skill Development</div>
                      <div className="class-mode">🌐 Online · Zoom</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
