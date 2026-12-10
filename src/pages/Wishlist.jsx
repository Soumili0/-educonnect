import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { courses } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Wishlist() {
  const { wishlist, toggleWishlist } = useAuth();
  const navigate = useNavigate();
  const wishlistCourses = courses.filter(c => wishlist.includes(c.id));

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="My Wishlist" />
        <div style={{ padding: '28px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">❤️ My Wishlist</h1>
              <p className="page-subtitle">{wishlistCourses.length} course{wishlistCourses.length !== 1 ? 's' : ''} saved</p>
            </div>
            {wishlistCourses.length > 0 && (
              <button className="btn btn-outline" onClick={() => navigate('/courses')}>Browse More</button>
            )}
          </div>

          {wishlistCourses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px', background: 'white', borderRadius: '16px' }}>
              <div style={{ fontSize: '72px', marginBottom: '20px' }}>🤍</div>
              <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '8px' }}>Your wishlist is empty</h3>
              <p style={{ color: '#636E72', marginBottom: '24px' }}>Save courses you're interested in by clicking the heart icon</p>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/courses')}>Explore Courses</button>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
              {wishlistCourses.map(course => <CourseCard key={course.id} course={course} />)}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
