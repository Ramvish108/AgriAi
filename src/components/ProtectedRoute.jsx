import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../Store/authStore'; // Fixed import path (lowercase 'store')

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { isAuthenticated, user } = useAuthStore();
  const location = useLocation();

  // Debug logging (remove in production)
  console.log('ProtectedRoute - isAuthenticated:', isAuthenticated);
  console.log('ProtectedRoute - user:', user);
  console.log('ProtectedRoute - allowedRoles:', allowedRoles);
  console.log('ProtectedRoute - current path:', location.pathname);

  // Case 1: User is not authenticated
  if (!isAuthenticated) {
    // Save the attempted location for redirect after login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Case 2: User is authenticated but role doesn't match
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    console.warn(`Access denied: User role "${user?.role}" not in allowed roles:`, allowedRoles);
    
    // Redirect to appropriate dashboard based on actual role
    const dashboard = user?.role === 'farmer' 
      ? '/farmer/dashboard' 
      : user?.role === 'customer' 
      ? '/customer/dashboard' 
      : user?.role === 'admin'
      ? '/admin/dashboard'
      : '/login';
    
    return <Navigate to={dashboard} replace />;
  }

  // Case 3: User is authenticated and has correct role
  return children;
};

export default ProtectedRoute;