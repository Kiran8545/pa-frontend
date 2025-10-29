import React from "react";
import { Routes, Route, Outlet } from "react-router-dom";

// Import all your components
import HarvestForm from "./components/HarvestForm";
import HarvestHistory from "./components/HarvestHistory";
import Login from "./components/Login"; // <-- Import new Login page
import Header from "./components/Header"; // <-- Import new Header
import ProtectedRoute from "./components/ProtectedRoute"; // <-- Import new guard

/**
 * This is a new "layout" component.
 * It ensures that logged-in users see the Header and then the content.
 */
const ProtectedLayout = () => (
  <>
    <Header />
    <div style={{ padding: "20px" }}>
      <Outlet /> {/* Child routes like Home, HarvestForm will render here */}
    </div>
  </>
);

// Kept your existing Home component
const Home = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>Welcome to Hunter's Reporting Portal</h1>
    <p>Submit and view your harvest reports easily.</p>
  </div>
);

function App() {
  return (
    <Routes>
      {/* ROUTE 1: PUBLIC
        The login page is the only public route.
      */}
      <Route path="/login" element={<Login />} />

      {/* ROUTE 2: PROTECTED
        This parent route uses your new ProtectedRoute.
        If you are not logged in, it will redirect you to "/login".
      */}
      <Route element={<ProtectedRoute />}>
        {/* If you ARE logged in, it will show the ProtectedLayout 
          (which is your new Header) and all the child routes.
        */}
        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/report-harvest" element={<HarvestForm />} />
          <Route path="/my-history" element={<HarvestHistory />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
