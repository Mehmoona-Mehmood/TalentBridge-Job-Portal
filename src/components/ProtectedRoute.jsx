import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../context/JobsContext';
import { dashboardPathFor } from '../utils/auth';

// Role-based guard. Wrap routes with <ProtectedRoute role="..."/> as a layout route.
export default function ProtectedRoute({ role }) {
  const { user } = useApp();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (user.role !== role) return <Navigate to={dashboardPathFor(user.role)} replace />;
  return <Outlet />;
}
