import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Register from './pages/Register';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import Dashboard from './pages/Dashboard';
import CourseListing from './pages/CourseListing';
import CourseDetails from './pages/CourseDetails';
import Enroll from './pages/Enroll';
import Payment from './pages/Payment';
import Profile from './pages/Profile';
import MyLearning from './pages/MyLearning';
import Wishlist from './pages/Wishlist';
import Notifications from './pages/Notifications';
import Contact from './pages/Contact';
import Settings from './pages/Settings';

// Protected Route wrapper
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Protected */}
      <Route path="/dashboard"    element={<PrivateRoute><Dashboard /></PrivateRoute>} />
      <Route path="/courses"      element={<PrivateRoute><CourseListing /></PrivateRoute>} />
      <Route path="/courses/:id"  element={<PrivateRoute><CourseDetails /></PrivateRoute>} />
      <Route path="/enroll/:id"   element={<PrivateRoute><Enroll /></PrivateRoute>} />
      <Route path="/payment/:id"  element={<PrivateRoute><Payment /></PrivateRoute>} />
      <Route path="/my-learning"  element={<PrivateRoute><MyLearning /></PrivateRoute>} />
      <Route path="/wishlist"     element={<PrivateRoute><Wishlist /></PrivateRoute>} />
      <Route path="/notifications"element={<PrivateRoute><Notifications /></PrivateRoute>} />
      <Route path="/profile"      element={<PrivateRoute><Profile /></PrivateRoute>} />
      <Route path="/settings"     element={<PrivateRoute><Settings /></PrivateRoute>} />
      <Route path="/contact"      element={<PrivateRoute><Contact /></PrivateRoute>} />

      {/* Default */}
      <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
