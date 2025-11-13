import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet, useLocation } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  // ✅ Properly destructure everything from the context
  const auth = useAuth();
  const { isAuthenticated, user, loading } = auth || {};
  const location = useLocation();

  // ✅ Log to verify
  console.log("ProtectedRoute check:", { isAuthenticated, user, loading });

  // Wait for auth to finish loading
  if (loading) {
    return <div>Loading session...</div>;
  }

  // Not logged in → go to login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role-based access control
  const role = user?.role;
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  // ✅ Authorized → render the nested route
  return <Outlet />;
};

export default ProtectedRoute;
