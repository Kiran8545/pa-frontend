// 1. Import the shared Axios instance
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
      console.warn("⚠️ Token invalid or expired. Redirecting to login...");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

//
// ------------------------------
// ✅ ADMIN DASHBOARD ENDPOINTS
// ------------------------------
//

// --- Dashboard / Analytics Stats ---
export const getDashboardStats = () => {
  return apiClient.get("/admin/dashboard/stats");
};

//
// ------------------------------
// ✅ ADMIN HARVEST REPORT ENDPOINTS
// ------------------------------
//

// --- Get all harvest reports ---
export const getHarvestReports = () => {
  return apiClient.get("/admin/harvests");
};

// --- Get harvest reports by license tag ---
export const getHarvestsByLicense = (tagNumber) => {
  return apiClient.get(`/admin/harvests/license/${tagNumber}`);
};

// --- Approve a harvest report ---
export const approveHarvestReport = (id) => {
  return apiClient.put(`/admin/harvests/${id}/approve`);
};

// --- Delete a harvest report ---
export const deleteHarvestReport = (id) => {
  return apiClient.delete(`/admin/harvests/${id}`);
};

//
// ------------------------------
// ✅ ADMIN USER MANAGEMENT ENDPOINTS
// ------------------------------
//

// --- Get all users ---
export const getAllUsers = () => {
  return apiClient.get("/admin/users");
};

// --- Delete a user ---
export const deleteUser = (id) => {
  return apiClient.delete(`/admin/users/${id}`);
};

// --- Update user role ---
export const updateUserRole = (id, role) => {
  return apiClient.put(`/admin/users/${id}/role`, { role });
};
