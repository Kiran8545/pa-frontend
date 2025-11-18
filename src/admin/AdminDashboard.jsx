import React from "react";
import { Outlet, NavLink } from "react-router-dom";
import "./Admin.css";
import { LogOut, Download, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const AdminDashboard = () => {
  const adminName = localStorage.getItem("email") || "Admin User";
  const { logout } = useAuth();

  return (
    <div className="admin-wrapper">
      {/* TOP HEADER - GRADIENT */}
      <div className="admin-header-gradient">
        <div className="admin-header-left">
          <div className="pgc-logo-circle">PGC</div>

          <div className="pgc-title-block">
            <h2>Pennsylvania Game Commission</h2>
            <p>Harvest Reporting Portal</p>
          </div>

          <nav className="admin-nav-links">
            <NavLink to="/admin/overview" className="admin-nav-link">
              Admin Dashboard
            </NavLink>
            <NavLink to="/admin/harvests" className="admin-nav-link">
              All Reports
            </NavLink>
            <NavLink to="/admin/history" className="admin-nav-link">
              Harvest History
            </NavLink>
          </nav>
        </div>

        <div className="admin-header-right">
          <div className="admin-user-pill">
            <User size={16} />
            <span>{adminName}</span>
            <span className="admin-role-tag">Admin</span>
          </div>

          <button className="logout-outline-btn" onClick={logout}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* TITLE SECTION */}
      <div className="admin-title-section">
        <div className="admin-title-icon">📊</div>
        <h1>Admin Dashboard</h1>
        <p>Harvest Reporting Management System</p>

        <button className="export-btn">
          <Download size={18} />
          Export Reports
        </button>
      </div>

      {/* MAIN CONTENT */}
      <div className="admin-content-container">
        <div className="admin-page-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
