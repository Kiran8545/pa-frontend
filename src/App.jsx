import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HarvestForm from "./components/HarvestForm.jsx";
import HarvestHistory from "./components/HarvestHistory.jsx";
import Navbar from "./components/Navbar.jsx";
import { LoginPage } from "./pages/LoginPage.jsx"; // <-- NEW IMPORT
import { ProtectedRoute } from "./components/ProtectedRoute.jsx"; // <-- NEW IMPORT

const Home = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>Welcome to Hunter's Reporting Portal</h1>
    <p>Please log in to submit or view your reports.</p>
  </div>
);

function App() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          {/* --- Public Routes --- */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />

          {/* --- Protected Routes --- */}
          {/* This Route element wraps all routes that require login */}
          <Route element={<ProtectedRoute />}>
            <Route path="/report-harvest" element={<HarvestForm />} />
            <Route path="/my-history" element={<HarvestHistory />} />
          </Route>

          {/* Redirect any unknown URL to the home page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
