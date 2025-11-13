// src/services/harvestService.js
import apiClient from "../api/axiosConfig";

// ✅ Submit a new harvest report
export const submitHarvest = (harvestData) => {
  console.log("Submitting harvest with token:", localStorage.getItem("token"));
  return apiClient.post("/harvest", harvestData);
};

// ✅ Get the logged-in user's harvest history
export const getMyHarvestHistory = () => {
  console.log(
    "Fetching harvest history with token:",
    localStorage.getItem("token")
  );
  return apiClient.get("/harvest");
  // If your backend uses /harvest/my-reports, use:
  // return apiClient.get("/harvest/my-reports");
};

// ✅ Update a harvest report
export const updateHarvest = (reportId, harvestData) => {
  return apiClient.put(`/harvest/${reportId}`, harvestData);
};

// ✅ Delete a harvest report
export const deleteHarvest = (reportId) => {
  return apiClient.delete(`/harvest/${reportId}`);
};
