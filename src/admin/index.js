import React, { useState } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminHarvests from "./AdminHarvests";
import AdminUsers from "./AdminUsers";
import AdminAnalytics from "./AdminAnalytics";
import "./Admin.css";

const AdminDashboardIndex = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="admin-container">
      <AdminNavbar />
      <div className="admin-body">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="admin-content">
          <AdminHeader />
          {activeTab === "overview" && (
            <p>Welcome to the admin dashboard overview!</p>
          )}
          {activeTab === "harvests" && <AdminHarvests />}
          {activeTab === "users" && <AdminUsers />}
          {activeTab === "analytics" && <AdminAnalytics />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboardIndex;
