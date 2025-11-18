// src/services/adminService.js

// 1. Import Axios
import axios from "axios";

// 2. Configure the API client with base URL
const apiClient = axios.create({
  baseURL: "http://localhost:8090/api",
});

// 3. Automatically attach the JWT token to every request
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 4. Handle expired / invalid tokens globally
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 403) {
      console.warn("⚠️ Token expired or invalid. Redirecting to login...");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

//
// ======================================================
// ✅ ADMIN DASHBOARD ENDPOINTS
// ======================================================
//

// Get dashboard statistics
export const getDashboardStats = () => {
  return apiClient.get("/admin/harvests/dashboard/stats");
};

// Get recent harvest submissions for dashboard
export const getRecentAdminReports = () => {
  return apiClient.get("/admin/harvests/recent");
};

//
// ======================================================
// ✅ ADMIN HARVEST REPORT ENDPOINTS
// ======================================================
//

// Get all reports
export const getHarvestReports = () => {
  return apiClient.get("/admin/harvests");
};

// Get by license tag
export const getHarvestsByLicense = (tagNumber) => {
  return apiClient.get(`/admin/harvests/license/${tagNumber}`);
};

// Approve a report
export const approveHarvestReport = (id) => {
  return apiClient.put(`/admin/harvests/${id}/approve`);
};

// Delete report
export const deleteHarvestReport = (id) => {
  return apiClient.delete(`/admin/harvests/${id}`);
};

// Update report
export const updateReport = (id, data) => {
  return apiClient.put(`/admin/harvests/${id}`, data);
};

//
// ======================================================
// ✅ ADMIN USER MANAGEMENT
// ======================================================
//

// Get all users
export const getAllUsers = () => {
  return apiClient.get("/admin/users");
};

// Delete user
export const deleteUser = (id) => {
  return apiClient.delete(`/admin/users/${id}`);
};

// Update role
export const updateUserRole = (id, role) => {
  return apiClient.put(`/admin/users/${id}/role`, { role });
};

//
// ======================================================
// DEFAULT EXPORT (optional)
// ======================================================
//
export default {
  getDashboardStats,
  getRecentAdminReports,
  getHarvestReports,
  getHarvestsByLicense,
  approveHarvestReport,
  deleteHarvestReport,
  updateReport,
  getAllUsers,
  deleteUser,
  updateUserRole,
};
export const getAdminStats = getDashboardStats;
