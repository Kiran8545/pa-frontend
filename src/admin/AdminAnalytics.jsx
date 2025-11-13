import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";
import "./Admin.css";
import { getDashboardStats } from "../services/adminService"; // Adjust path as needed

// --- 1. StatCard Component ---
const StatCard = ({ title, value }) => {
  return (
    <div
      className="stat-card"
      style={{
        backgroundColor: "#f9f9f9",
        padding: "1.5rem",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <h4 style={{ margin: 0, color: "#555" }}>{title}</h4>
      <p
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          margin: "10px 0 0",
          color: "#2F5233",
        }}
      >
        {value}
      </p>
    </div>
  );
};

// --- 2. Static Chart Data ---
const sampleData = [
  { name: "White-tailed Deer", reports: 7 },
  { name: "Wild Turkey", reports: 2 },
  { name: "Ruffed Grouse", reports: 1 },
  { name: "Black Bear", reports: 1 },
  { name: "Pheasant", reports: 1 },
];

// --- 3. Main AdminAnalytics Component ---
const AdminAnalytics = () => {
  // State for your API data
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalHarvests: 0,
    pendingReports: 0,
  });
  const [loading, setLoading] = useState(true);

  // useEffect to fetch stats from your service
  useEffect(() => {
    getDashboardStats()
      .then((response) => {
        setStats(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching dashboard stats:", error);
        setLoading(false);
      });
  }, []); // Empty array means this runs once on mount

  if (loading) {
    return <div>Loading analytics...</div>;
  }

  // --- 4. Combined JSX Return ---
  return (
    <div className="admin-overview-page">
      <h2>Overview</h2>

      {/* Stats Card Section (from your API) */}
      <div
        className="stats-container"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1.5rem",
          marginBottom: "2rem",
        }}
      >
        <StatCard title="Total Users" value={stats.totalUsers} />
        <StatCard title="Total Harvests" value={stats.totalHarvests} />
        <StatCard title="Pending Reports" value={stats.pendingReports} />
      </div>

      {/* Bar Chart Section (using static data for now) */}
      <div
        className="admin-analytics-chart"
        style={{
          width: "100%",
          height: "400px",
          backgroundColor: "#f9f9f9",
          padding: "1rem",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
        }}
      >
        <h3
          style={{
            color: "#2F5233",
            textAlign: "center",
            marginBottom: "1rem",
          }}
        >
          Reports by Species
        </h3>

        <ResponsiveContainer width="100%" height="85%">
          <BarChart
            data={sampleData} // Using static sampleData for now
            margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="reports" fill="#2F5233" barSize={45} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminAnalytics;
