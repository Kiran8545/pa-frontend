import axios from "axios";

const API_URL = "http://localhost:8090/api/harvest";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  if (!token) return {};
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

export const submitHarvest = (harvestData) =>
  axios.post(API_URL, harvestData, getAuthHeaders());
export const getMyHarvestHistory = () =>
  axios.get(`${API_URL}/my-reports`, getAuthHeaders());
export const updateHarvest = (reportId, harvestData) =>
  axios.put(`${API_URL}/${reportId}`, harvestData, getAuthHeaders());
export const deleteHarvest = (reportId) =>
  axios.delete(`${API_URL}/${reportId}`, getAuthHeaders());
