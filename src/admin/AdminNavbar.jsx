// src/admin/AdminNavbar.jsx
import React from "react";
import { NavLink } from "react-router-dom";
import "./Admin.css";

const AdminNavbar = () => {
  const adminEmail = localStorage.getItem("email") || "admin@example.com";

  return (
    <header className="admin-navbar">
      <div className="admin-navbar-left">
        <h3>Admin Panel</h3>

        {/* ⭐ Admin navigation */}
        <nav className="admin-nav-links">
          <NavLink to="/admin/overview">Overview</NavLink>
          <NavLink to="/admin/report">Report Harvest</NavLink>
          <NavLink to="/admin/history">Harvest History</NavLink>
          <NavLink to="/admin/harvests">All Reports</NavLink>
          <NavLink to="/admin/users">Users</NavLink>
        </nav>
      </div>

      {/* ⭐ Admin profile section */}
      <div className="admin-profile">
        <span className="admin-email">{adminEmail}</span>
        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="Admin Avatar"
          className="admin-avatar"
        />
      </div>
    </header>
  );
};

export default AdminNavbar;
