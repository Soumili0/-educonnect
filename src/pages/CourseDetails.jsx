import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { courses } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './CourseDetails.css';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist, isEnrolled } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const course = courses.find(c => c.id === parseInt(id));

  if (!course) return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Course Not Found" />
        <div style={{ padding: '60px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px' }}>😕</div>
          <h2>Course not found</h2>
          <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/courses')}>Browse Courses</button>
        </div>
      </main>
    </div>
  );

  const enrolled = isEnrolled(course.id);
  const inWishlist = isInWishlist(course.id);
  const discount = Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);

  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < Math.floor(rating) ? '#FDCB6E' : '#E2E8F0', fontSize: '18px' }}>★</span>
    ));

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Course Details" />
        <div className="course-details-layout">

          {/* Hero Section */}
          <div className="course-hero">
            <div className="course-hero-info">
              <div className="course-hero-tags">
                <span className="badge badge-primary">{course.category}</span>
                <span className="badge badge-info">{course.level}</span>
                {course.badge && <span className="badge" style={{ background: course.badgeColor, color: 'white' }}>{course.badge}</span>}
              </div>
              <h1 className="course-hero-title">{course.title}</h1>
              <p className="course-hero-desc">{course.description}</p>
              <div className="course-hero-meta">
                <div className="course-rating-row">
                  <div className="stars">{renderStars(course.rating)}</div>
                  <span className="rating-big">{course.rating}</span>
                  <span style={{ color: '#B2BEC3', fontSize: '14px' }}>({course.reviews.toLocaleString()} reviews)</span>
                </div>
                <div className="course-stats-row">
                  <span>👥 {course.enrolled.toLocaleString()} students</span>
                  <span>⏱ {course.duration}</span>
                  <span>📖 {course.lessons} lessons</span>
                  {course.certificate && <span>🏆 Certificate</span>}
                </div>
                <div className="course-instructor-info">
                  <div className="instructor-avatar">
                    {course.instructor.split(' ').map(w => w[0]).join('')}
                  </div>
                  <span>Created by <strong>{course.instructor}</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="course-details-body">
            {/* Left */}
            <div className="course-details-left">
              {/* Tabs */}
              <div className="detail-tabs">
                {['overview', 'curriculum', 'reviews'].map(tab => (
                  <button
                    key={tab}
                    className={`detail-tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {activeTab === 'overview' && (
                <div className="detail-section">
                  <div className="card">
                    <h3>What You'll Learn</h3>
                    <div className="learn-grid">
                      {course.chapters.map(ch => (
                        <div key={ch} className="learn-item">✅ {ch}</div>
                      ))}
                    </div>
                  </div>
                  <div className="card" style={{ marginTop: '16px' }}>
                    <h3>Course Description</h3>
                    <p style={{ color: '#636E72', lineHeight: '1.8', marginTop: '12px' }}>{course.description}</p>
                    <p style={{ color: '#636E72', lineHeight: '1.8', marginTop: '12px' }}>
                      This comprehensive course covers all aspects of {course.title}. You'll work on real-world projects,
                      build a strong portfolio, and gain practical skills that employers are looking for.
                      Whether you're a complete beginner or have some experience, this course will take you
                      from fundamentals to advanced concepts step by step.
                    </p>
                  </div>
                  <div className="card" style={{ marginTop: '16px' }}>
                    <h3>Requirements / Eligibility</h3>
                    <ul style={{ color: '#636E72', paddingLeft: '20px', marginTop: '12px', lineHeight: '2' }}>
                      <li>{course.eligibility}</li>
                      <li>A computer with internet connection</li>
                      <li>Passion and dedication to learn</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'curriculum' && (
                <div className="card">
                  <h3>Course Curriculum</h3>
                  <p style={{ color: '#636E72', fontSize: '14px', marginTop: '4px', marginBottom: '16px' }}>{course.lessons} lessons • {course.duration}</p>
                  {course.chapters.map((ch, i) => (
                    <div key={ch} className="curriculum-section">
                      <div className="curriculum-header">
                        <span>Section {i + 1}: {ch}</span>
                        <span style={{ fontSize: '12px', color: '#636E72' }}>{Math.floor(course.lessons / course.chapters.length)} lessons</span>
                      </div>
                      <div className="curriculum-lessons">
                        {Array.from({ length: 3 }, (_, j) => (
                          <div key={j} className="lesson-item">
                            <span>▶ Lesson {i * 3 + j + 1}: {ch} - Part {j + 1}</span>
                            <span style={{ fontSize: '12px', color: '#B2BEC3' }}>{Math.floor(Math.random() * 15) + 5} min</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="card">
                  <h3>Student Reviews</h3>
                  <div className="reviews-summary">
                    <div className="rating-big-number">
                      <span style={{ fontSize: '56px', fontWeight: '800' }}>{course.rating}</span>
                      <div className="stars" style={{ justifyContent: 'center', margin: '4px 0' }}>{renderStars(course.rating)}</div>
                      <span style={{ fontSize: '14px', color: '#636E72' }}>Course Rating</span>
                    </div>
                    <div className="rating-bars">
                      {[5, 4, 3, 2, 1].map(star => (
                        <div key={star} className="rating-bar-row">
                          <div className="progress-bar-wrapper" style={{ flex: 1 }}>
                            <div className="progress-bar-fill" style={{ width: `${star === 5 ? 70 : star === 4 ? 20 : star === 3 ? 7 : star === 2 ? 2 : 1}%` }} />
                          </div>
                          <span style={{ fontSize: '13px', color: '#FDCB6E' }}>{'★'.repeat(star)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="reviews-list">
                    {[
                      { name: 'Priya M.', rating: 5, comment: 'Excellent course! The instructor explains everything very clearly. Highly recommended for beginners.' },
                      { name: 'Amit K.', rating: 4, comment: 'Great content and well structured. I learned a lot. Some advanced topics could be covered more in depth.' },
                      { name: 'Sneha R.', rating: 5, comment: 'Best course I have taken on this platform. Practical projects really helped me understand the concepts.' },
                    ].map(review => (
                      <div key={review.name} className="review-item">
                        <div className="reviewer-avatar">{review.name[0]}</div>
                        <div>
                          <div style={{ fontWeight: 700, marginBottom: '4px' }}>{review.name}</div>
                          <div className="stars" style={{ marginBottom: '6px' }}>{renderStars(review.rating)}</div>
                          <p style={{ fontSize: '14px', color: '#636E72' }}>{review.comment}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right — Purchase Card */}
            <div className="course-purchase-card card">
              <img src={course.image} alt={course.title} className="purchase-card-img" />
              <div className="purchase-price">
                {course.price === 0
                  ? <span className="price-free" style={{ fontSize: '28px' }}>Free</span>
                  : <>
                    <span style={{ fontSize: '30px', fontWeight: '800' }}>₹{course.price.toLocaleString()}</span>
                    <span style={{ fontSize: '16px', color: '#B2BEC3', textDecoration: 'line-through', marginLeft: '8px' }}>₹{course.originalPrice.toLocaleString()}</span>
                    <span className="badge badge-danger" style={{ marginLeft: '8px' }}>{discount}% OFF</span>
                  </>
                }
              </div>
              {enrolled ? (
                <div style={{ textAlign: 'center', padding: '12px', background: 'rgba(0,184,148,0.1)', borderRadius: '10px', marginTop: '12px' }}>
                  <span style={{ color: '#00B894', fontWeight: 700 }}>✅ You are enrolled in this course</span>
                </div>
              ) : (
                <>
                  <button
                    className="btn btn-primary btn-lg w-full"
                    style={{ marginTop: '16px' }}
                    onClick={() => navigate(`/enroll/${course.id}`)}
                  >
                    🚀 Enroll Now
                  </button>
                  <button
                    className={`btn btn-outline btn-lg w-full ${inWishlist ? '' : ''}`}
                    style={{ marginTop: '10px' }}
                    onClick={() => toggleWishlist(course.id)}
                  >
                    {inWishlist ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
                  </button>
                </>
              )}
              <div className="purchase-includes">
                <h4>This course includes:</h4>
                <ul>
                  <li>⏱ {course.duration} of on-demand video</li>
                  <li>📱 Access on mobile and desktop</li>
                  <li>📖 {course.lessons} downloadable resources</li>
                  {course.certificate && <li>🏆 Certificate of completion</li>}
                  <li>♾️ Full lifetime access</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
