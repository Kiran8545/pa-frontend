// src/admin/AdminOverview.jsx
import React, { useEffect, useState } from "react";
import "./Admin.css"; // use your main admin styles + gradient
import {
  getRecentAdminReports,
  getDashboardStats,
} from "../services/adminService";

import { Eye } from "lucide-react";

const AdminOverview = () => {
  const [stats, setStats] = useState({
    totalReports: 0,
    uniqueHunters: 0,
    wmUs: 0,
    speciesCount: 0,
  });

  const [recent, setRecent] = useState([]);

  useEffect(() => {
    loadStats();
    loadRecent();
  }, []);

  const loadStats = async () => {
    try {
      const res = await getDashboardStats(); // ⭐ MUST BE THIS
      console.log("Dashboard Stats:", res.data); // ⭐ CHECK THIS OUTPUT!!
      setStats(res.data);
    } catch (err) {
      console.error("Stats error:", err);
    }
  };

  const loadRecent = async () => {
    try {
      const res = await getRecentAdminReports();
      setRecent(res.data);
    } catch (e) {
      console.log("Recent error:", e);
    }
  };

  return (
    <div className="admin-page-wrapper">
      {/* ====== TOP METRIC CARDS ====== */}
      <div className="admin-stats-grid">
        <div className="stat-card blue">
          <h3>Total Reports</h3>
          <p className="stat-number">{stats.totalReports}</p>
          <span className="stat-subtext">All submissions</span>
        </div>

        <div className="stat-card pink">
          <h3>Unique Hunters</h3>
          <p className="stat-number">{stats.uniqueHunters}</p>
          <span className="stat-subtext">Active users</span>
        </div>

        <div className="stat-card purple">
          <h3>WMUs Covered</h3>
          <p className="stat-number">{stats.wmUs}</p>
          <span className="stat-subtext">Management units</span>
        </div>

        <div className="stat-card orange">
          <h3>Species Types</h3>
          <p className="stat-number">{stats.speciesCount}</p>
          <span className="stat-subtext">Different species</span>
        </div>
      </div>

      {/* ====== RECENT SUBMISSIONS TABLE ====== */}
      <div className="recent-submissions-card">
        <h2 className="section-title">📈 Recent Submissions</h2>

        <table className="modern-harvest-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Hunter ID</th>
              <th>Species</th>
              <th>WMU</th>
              <th>County</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {recent.map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.harvestTime).toLocaleDateString()}</td>
                <td>{r.hunterEmail}</td>
                <td>{r.species}</td>
                <td>
                  <span className="wmu-pill">{r.wildlifeManagementUnit}</span>
                </td>
                <td>{r.county}</td>
                <td>
                  <button className="table-icon-btn">
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {recent.length === 0 && (
              <tr>
                <td colSpan={6} className="empty-row">
                  No recent submissions
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
  console.log("ADMIN OVERVIEW RENDERED");
};

export default AdminOverview;
