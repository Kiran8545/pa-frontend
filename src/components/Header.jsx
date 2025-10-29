import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Header.css"; // We will create this next
//import pgcLogo from "../assets/pgc-logo.svg"; // You will need to add this logo

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="app-header">
      <div className="header-left">
        {/* You need to save the PGC logo (from the image) to src/assets/pgc-logo.svg */}
        {/* <img src={pgcLogo} alt="PGC Logo" className="header-logo" /> */}

        {/* Fallback if you don't have the logo image: */}
        <div className="logo-placeholder">PGC</div>

        <div className="header-title">
          <h1>Pennsylvania Game Commission</h1>
          <h2>Harvest Reporting Portal</h2>
        </div>
      </div>
      <nav className="header-nav">
        <NavLink to="/report-harvest">Report Harvest</NavLink>
        <NavLink to="/my-history">Harvest History</NavLink>
      </nav>
      <div className="header-right">
        <div className="user-info-box">
          <span>{user?.username || "Hunter"}</span>
        </div>
        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
