import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './CourseCard.css';

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist, isEnrolled } = useAuth();
  const inWishlist = isInWishlist(course.id);
  const enrolled = isEnrolled(course.id);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} style={{ color: i < Math.floor(rating) ? '#FDCB6E' : '#E2E8F0' }}>★</span>
    ));
  };

  return (
    <div className="course-card" onClick={() => navigate(`/courses/${course.id}`)}>
      <div className="course-card-img">
        <img src={course.image} alt={course.title} loading="lazy" />
        {course.badge && (
          <span className="course-badge" style={{ background: course.badgeColor }}>
            {course.badge}
          </span>
        )}
        <button
          className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
          onClick={(e) => { e.stopPropagation(); toggleWishlist(course.id); }}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {inWishlist ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="course-card-body">
        <div className="course-card-tags">
          {course.tags.slice(0, 2).map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
          <span className="tag tag-level">{course.level}</span>
        </div>
        <h3 className="course-card-title">{course.title}</h3>
        <p className="course-card-instructor">👨‍🏫 {course.instructor}</p>
        <div className="course-card-rating">
          <div className="stars">{renderStars(course.rating)}</div>
          <span className="rating-num">{course.rating}</span>
          <span className="rating-count">({course.reviews.toLocaleString()})</span>
        </div>
        <div className="course-card-meta">
          <span>⏱ {course.duration}</span>
          <span>📖 {course.lessons} lessons</span>
          <span>👥 {(course.enrolled / 1000).toFixed(1)}k</span>
        </div>
        <div className="course-card-footer">
          <div className="course-price">
            {course.price === 0
              ? <span className="price-free">Free</span>
              : <>
                  <span className="price-current">₹{course.price.toLocaleString()}</span>
                  <span className="price-original">₹{course.originalPrice.toLocaleString()}</span>
                </>
            }
          </div>
          {enrolled
            ? <span className="enrolled-tag">✅ Enrolled</span>
            : <button className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); navigate(`/courses/${course.id}`); }}>
                Enroll
              </button>
          }
        </div>
      </div>
    </div>
  );
}
