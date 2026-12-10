import React, { createContext, useContext, useState, useEffect } from 'react';
import { enrolledCourses } from '../data/mockData';

const AuthContext = createContext(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('educonnect_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('educonnect_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [enrolled, setEnrolled] = useState(() => {
    const saved = localStorage.getItem('educonnect_enrolled');
    return saved ? JSON.parse(saved) : enrolledCourses;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('educonnect_notifs');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (user) localStorage.setItem('educonnect_user', JSON.stringify(user));
    else localStorage.removeItem('educonnect_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('educonnect_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('educonnect_enrolled', JSON.stringify(enrolled));
  }, [enrolled]);

  useEffect(() => {
    localStorage.setItem('educonnect_notifs', JSON.stringify(notifications));
  }, [notifications]);

  const login = (email, password) => {
    // Mock login — accept any credentials
    const mockUser = {
      id: 1,
      firstName: "Rahul",
      lastName: "Das",
      email: email || "rahul.das@example.com",
      username: "rahuldas",
      mobile: "9876543210",
      dob: "2000-05-15",
      gender: "male",
      country: "IN",
      state: "West Bengal",
      city: "Kolkata",
      pin: "700001",
      bio: "Passionate learner & software developer.",
      avatar: null,
      joinDate: "2026-01-15",
      level: "Level 12",
      hoursLearned: 48,
      streak: 7,
    };
    setUser(mockUser);
    return { success: true };
  };

  const register = (data) => {
    const newUser = {
      id: Date.now(),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      username: data.username,
      mobile: data.mobile,
      dob: data.dob,
      gender: data.gender,
      country: data.country,
      state: data.state,
      city: data.city,
      pin: data.pin,
      bio: "",
      avatar: null,
      joinDate: new Date().toISOString().split('T')[0],
      level: "Level 1",
      hoursLearned: 0,
      streak: 0,
    };
    setUser(newUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('educonnect_user');
  };

  const updateUser = (data) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const toggleWishlist = (courseId) => {
    setWishlist(prev =>
      prev.includes(courseId)
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const isInWishlist = (courseId) => wishlist.includes(courseId);

  const enrollCourse = (courseId) => {
    if (!enrolled.find(e => e.courseId === courseId)) {
      const newEntry = {
        id: Date.now(),
        courseId,
        progress: 0,
        startDate: new Date().toISOString().split('T')[0],
        status: "in-progress",
      };
      setEnrolled(prev => [...prev, newEntry]);
    }
  };

  const isEnrolled = (courseId) => enrolled.some(e => e.courseId === courseId);

  const getProgress = (courseId) => {
    const e = enrolled.find(en => en.courseId === courseId);
    return e ? e.progress : 0;
  };

  const addNotification = (notif) => {
    setNotifications(prev => [{ ...notif, id: Date.now(), read: false, time: "Just now" }, ...prev]);
  };

  const markNotifRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AuthContext.Provider value={{
      user, login, register, logout, updateUser,
      wishlist, toggleWishlist, isInWishlist,
      enrolled, enrollCourse, isEnrolled, getProgress,
      notifications, addNotification, markNotifRead, markAllRead, unreadCount,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
