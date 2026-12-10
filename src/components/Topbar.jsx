import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Topbar.css';

export default function Topbar({ title }) {
  const { user, unreadCount } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/courses?q=${encodeURIComponent(search)}`);
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h2 className="topbar-title">{title}</h2>
      </div>
      <div className="topbar-right">
        <form className="topbar-search" onSubmit={handleSearch}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search courses, topics..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </form>
        <button className="topbar-icon-btn" onClick={() => navigate('/notifications')}>
          <span>🔔</span>
          {unreadCount > 0 && <span className="topbar-badge">{unreadCount}</span>}
        </button>
        <div className="topbar-user" onClick={() => navigate('/profile')}>
          <div className="topbar-avatar">
            {user?.avatar
              ? <img src={user.avatar} alt="avatar" />
              : <span>{user?.firstName?.[0]}{user?.lastName?.[0]}</span>
            }
          </div>
          <div className="topbar-user-info">
            <div className="topbar-user-name">{user?.firstName} {user?.lastName}</div>
            <div className="topbar-user-role">Student</div>
          </div>
        </div>
      </div>
    </header>
  );
}
