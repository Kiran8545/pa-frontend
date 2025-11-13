import React from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";

// ... (all your imports are correct)
import AdminDashboard from "./admin/AdminDashboard";
import AdminAnalytics from "./admin/AdminAnalytics";
import AdminUsers from "./admin/AdminUsers";
import AdminHarvests from "./admin/AdminHarvests";
import Register from "./components/Register";
import HarvestForm from "./components/HarvestForm";
import HarvestHistory from "./components/HarvestHistory";
import Login from "./components/Login";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

// ... (Your ProtectedLayout and Home components are perfect)
const ProtectedLayout = () => (
  <>
    <Header />
    <div style={{ padding: "20px" }}>
      <Outlet />
    </div>
  </>
);

const Home = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>Welcome to Hunter's Reporting Portal</h1>
    <p>Submit and view your harvest reports easily.</p>
  </div>
);

/**
 * Main App component
 */
function App() {
  return (
    <Routes>
      {/* --- PUBLIC ROUTES --- */}
      {/* Group all public routes together */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* --- SHARED PROTECTED ROUTES (for Users & Admins) --- */}
      {/*
       * ✅ THE FIX IS HERE:
       * We now allow both "USER" and "ADMIN" to access the
       * main ProtectedLayout (Home, Report, History).
       * This fixes the infinite redirect loop for Admins.
       */}
      <Route element={<ProtectedRoute allowedRoles={["USER", "ADMIN"]} />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/report-harvest" element={<HarvestForm />} />
          <Route path="/my-history" element={<HarvestHistory />} />
        </Route>
      </Route>

      {/* --- ADMIN-ONLY PROTECTED ROUTES --- */}
      {/* This block was already correct.
          It ensures only "ADMIN" can access /admin/* routes.
        */}
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route path="/admin" element={<AdminDashboard />}>
          <Route index element={<AdminAnalytics />} />
          <Route path="overview" element={<AdminAnalytics />} />
          <Route path="harvests" element={<AdminHarvests />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>

      {/* --- CATCH-ALL ROUTE --- */}
      {/* Any unknown path redirects to the home page.
          This must be the LAST route.
        */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
