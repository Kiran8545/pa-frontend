// src/admin/AdminNavbar.jsx
import React from "react";
import "./Admin.css";

const AdminNavbar = () => {
  const adminEmail = localStorage.getItem("email") || "admin@example.com";

  return (
    <header className="admin-navbar">
      <h3>Welcome, Admin</h3>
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
