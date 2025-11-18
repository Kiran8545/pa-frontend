import React from "react";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";

// USER + SHARED COMPONENTS
import Register from "./components/Register";
import HarvestForm from "./components/HarvestForm";
import HarvestHistory from "./components/HarvestHistory";
import Login from "./components/Login";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

// ADMIN COMPONENTS
import AdminDashboard from "./admin/AdminDashboard";
import AdminOverview from "./admin/AdminOverview";
import AdminUsers from "./admin/AdminUsers";
import AdminHarvests from "./admin/AdminHarvests";

// ⭐ NEW — must be created or already exist
import AdminHarvestForm from "./admin/AdminHarvestForm";
import AdminHarvestHistory from "./admin/AdminHarvestHistory";

/* -------------------------
   SHARED PROTECTED LAYOUT
------------------------- */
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

/* -------------------------
          APP
------------------------- */
function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* SHARED USER + ADMIN ROUTES */}
      <Route element={<ProtectedRoute allowedRoles={["USER", "ADMIN"]} />}>
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/report-harvest" element={<HarvestForm />} />
          <Route path="/my-history" element={<HarvestHistory />} />
        </Route>
      </Route>

      {/* ADMIN-ONLY ROUTES */}
      <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
        <Route path="/admin" element={<AdminDashboard />}>
          {/* DEFAULT ADMIN HOME */}
          <Route index element={<AdminOverview />} />

          {/* ADMIN ROUTES */}
          <Route path="overview" element={<AdminOverview />} />

          {/* ⭐ ADMIN CAN SUBMIT REPORT LIKE USER */}
          <Route path="report" element={<AdminHarvestForm />} />

          {/* ⭐ ADMIN CAN VIEW HIS OWN HISTORY */}
          <Route path="history" element={<AdminHarvestHistory />} />

          <Route path="harvests" element={<AdminHarvests />} />
          <Route path="users" element={<AdminUsers />} />

          {/* CATCH ANY BAD ADMIN ROUTE */}
          <Route path="*" element={<Navigate to="/admin/overview" replace />} />
        </Route>
      </Route>

      {/* GLOBAL CATCH-ALL */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
