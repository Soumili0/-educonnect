import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/courses', icon: '📚', label: 'Courses' },
  { path: '/my-learning', icon: '🎓', label: 'My Learning' },
  { path: '/wishlist', icon: '❤️', label: 'Wishlist' },
  { path: '/notifications', icon: '🔔', label: 'Notifications' },
  { path: '/profile', icon: '👤', label: 'My Profile' },
  { path: '/settings', icon: '⚙️', label: 'Settings' },
  { path: '/contact', icon: '💬', label: 'Contact Us' },
];

export default function Sidebar() {
  const { user, logout, unreadCount } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">E</div>
        {!collapsed && <span className="logo-text">EduConnect</span>}
        <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? '→' : '←'}
        </button>
      </div>

      {/* User mini card */}
      {!collapsed && user && (
        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {user.avatar
              ? <img src={user.avatar} alt="avatar" />
              : <span>{user.firstName?.[0]}{user.lastName?.[0]}</span>
            }
            <span className="online-dot" />
          </div>
          <div className="sidebar-user-info">
            <div className="sidebar-user-name">{user.firstName} {user.lastName}</div>
            <div className="sidebar-user-role">Student</div>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="sidebar-nav">
        <div className="nav-section-label">{!collapsed && 'MAIN'}</div>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            title={collapsed ? item.label : ''}
          >
            <span className="nav-icon">{item.icon}</span>
            {!collapsed && <span className="nav-label">{item.label}</span>}
            {!collapsed && item.path === '/notifications' && unreadCount > 0 && (
              <span className="nav-badge">{unreadCount}</span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Upgrade card */}
      {!collapsed && (
        <div className="sidebar-upgrade">
          <div className="upgrade-emoji">👑</div>
          <div className="upgrade-title">Go Premium</div>
          <div className="upgrade-desc">Unlock unlimited courses & certificates</div>
          <button className="btn btn-primary btn-sm w-full" style={{ marginTop: '10px' }}>
            Upgrade Now
          </button>
        </div>
      )}

      {/* Logout */}
      <button className="sidebar-logout" onClick={handleLogout}>
        <span>🚪</span>
        {!collapsed && <span>Sign Out</span>}
      </button>
    </aside>
  );
}
