import React from 'react';
import { useAuth } from '../context/AuthContext';
import { notifications as defaultNotifs } from '../data/mockData';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

export default function Notifications() {
  const { notifications: userNotifs, markNotifRead, markAllRead } = useAuth();
  const allNotifs = [...userNotifs, ...defaultNotifs].slice(0, 15);
  const unread = allNotifs.filter(n => !n.read).length;

  const typeColor = { enrollment: '#6C5CE7', payment: '#00B894', reminder: '#E17055', achievement: '#FDCB6E', offer: '#FD79A8', update: '#00CEC9' };

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Notifications" />
        <div style={{ padding: '28px' }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">🔔 Notifications</h1>
              <p className="page-subtitle">{unread} unread notification{unread !== 1 ? 's' : ''}</p>
            </div>
            {unread > 0 && (
              <button className="btn btn-outline" onClick={markAllRead}>✅ Mark All Read</button>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {allNotifs.map(n => (
              <div key={n.id}
                onClick={() => markNotifRead(n.id)}
                style={{
                  background: n.read ? 'white' : 'rgba(108,92,231,0.04)',
                  borderRadius: '12px', padding: '16px 20px',
                  display: 'flex', gap: '14px', alignItems: 'flex-start',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  border: `1.5px solid ${n.read ? '#F0F2FF' : '#6C5CE7'}`,
                  cursor: 'pointer', transition: 'all 0.2s',
                }}>
                <div style={{
                  width: '44px', height: '44px', flexShrink: 0, borderRadius: '12px',
                  background: `${typeColor[n.type]}22`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '22px',
                }}>
                  {n.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <h4 style={{ fontSize: '15px', fontWeight: n.read ? 600 : 800, color: '#2D3436', marginBottom: '4px' }}>{n.title}</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                      <span style={{ fontSize: '11px', color: '#B2BEC3' }}>{n.time}</span>
                      {!n.read && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6C5CE7', display: 'inline-block' }} />}
                    </div>
                  </div>
                  <p style={{ fontSize: '13px', color: '#636E72', lineHeight: '1.6' }}>{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
