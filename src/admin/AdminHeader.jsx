import React from "react";
import "./Admin.css";
import { useAuth } from "../context/AuthContext";

const AdminNavbar = () => {
  const { logout, user } = useAuth();

  return (
    <nav className="admin-navbar">
      <div className="admin-navbar-left">
        <div className="logo-circle">PGC</div>
        <h2>Pennsylvania Game Commission</h2>
      </div>
      <div className="admin-navbar-right">
        <span className="admin-user">{user?.username || "Admin User"}</span>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default AdminNavbar;
