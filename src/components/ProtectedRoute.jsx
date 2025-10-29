import React from "react";
import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // Get the authentication state from our context
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    // If not logged in, redirect them to the login page
    return <Navigate to="/login" replace />;
  }

  // If logged in, show the child route (e.g., Home, HarvestForm)
  return <Outlet />;
};

export default ProtectedRoute;
