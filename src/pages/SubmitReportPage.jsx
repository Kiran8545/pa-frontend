import { useState } from "react";
import apiClient from "../api/axiosConfig"; // Our axios client does all the work!
import { useAuth } from "../context/AuthContext";

export function SubmitReportPage() {
  const { logout } = useAuth(); // Get logout function
  const [status, setStatus] = useState(""); // For success/error messages

  // State for the form, matching HarvestController.java DTO
  const [formData, setFormData] = useState({
    species: "Deer",
    sex: "Male",
    // Format must match @JsonFormat("yyyy-MM-dd'T'HH:mm")
    harvestTime: "2025-10-28T10:00",
    wildlifeManagementUnit: "2A",
    county: "Centre",
    township: "",
    licenseTagNumber: "ABC-123",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    try {
      // The endpoint from HarvestController.java is /api/harvest
      // The token is added automatically by our apiClient!
      const response = await apiClient.post("/api/harvest", {
        ...formData,
        harvestTime: `${formData.harvestTime}:00`, // Add seconds for full ISO
      });

      console.log("Report submitted:", response.data);
      setStatus(`Success! Confirmation: ${response.data.confirmationNumber}`);
      // Clear form?
      // e.target.reset();
    } catch (err) {
      console.error(err);
      if (err.response && err.response.status === 401) {
        setStatus("Session expired. Please log in again.");
        logout(); // Log out the user if token is bad
      } else {
        setStatus("Error submitting report.");
      }
    }
  };

  return (
    <div>
      <h2>Submit Harvest Report</h2>
      <button onClick={logout} style={{ float: "right" }}>
        Logout
      </button>
      <form onSubmit={handleSubmit}>
        {/* Simplified form for brevity. Add all fields from state. */}
        <div>
          <label>Species: </label>
          <input
            name="species"
            value={formData.species}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>License Tag: </label>
          <input
            name="licenseTagNumber"
            value={formData.licenseTagNumber}
            onChange={handleChange}
          />
        </div>
        <div>
          <label>Harvest Time: </label>
          <input
            type="datetime-local"
            name="harvestTime"
            value={formData.harvestTime}
            onChange={handleChange}
          />
        </div>
        {/* Add inputs for sex, WMU, county, township... */}

        <button type="submit">Submit Report</button>
      </form>
      {status && <p>{status}</p>}
    </div>
  );
}
