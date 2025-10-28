import React from "react";
import { Routes, Route } from "react-router-dom";
import HarvestForm from "./components/HarvestForm.jsx";
import HarvestHistory from "./components/HarvestHistory.jsx";
import Navbar from "./components/Navbar.jsx";

const Home = () => (
  <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h1>Welcome to Hunter's Reporting Portal</h1>
    <p>Submit and view your harvest reports easily.</p>
  </div>
);

function App() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report-harvest" element={<HarvestForm />} />
          <Route path="/my-history" element={<HarvestHistory />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
