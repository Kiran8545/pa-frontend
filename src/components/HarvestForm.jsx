import React, { useState } from "react";
import { submitHarvest } from "../services/harvestService";
import { useNavigate } from "react-router-dom";
import "./HarvestForm.css"; // Import the new CSS file
import { useAuth } from "../context/AuthContext";

// Helper function to get today's date in YYYY-MM-DD format
const getTodayDate = () => {
  const today = new Date();
  return today.toISOString().split("T")[0];
};

const HarvestForm = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    harvestDate: getTodayDate(),
    harvestTime: "", // <-- ADDED
    gameType: "",
    species: "",
    wildlifeManagementUnit: "",
    county: "",
    sex: "",
    harvestMethod: "",
    weight: "",
    antlerPoints: "",
    harvestLocation: "",
    licenseTagNumber: "", // <-- ADDED
    additionalNotes: "",
  });
  if (!user) {
  return <p style={{ padding: "20px" }}>Loading user info...</p>;
}

  const [error, setError] = useState(null);
  const [confirmation, setConfirmation] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // --- FIX START: Combine Date and Time for the backend ---

    // 1. Create a copy of the data to modify
    const dataToSend = { ...formData };

    // 2. Combine date and time into the 'harvestTime' field
    if (dataToSend.harvestTime) {
      // If user provided a time, combine them
      dataToSend.harvestTime = `${dataToSend.harvestDate}T${dataToSend.harvestTime}`;
    } else {
      // If time is empty, send the date at midnight
      dataToSend.harvestTime = `${dataToSend.harvestDate}T00:00:00`;
    }

    // 3. Delete the now-redundant harvestDate field
    delete dataToSend.harvestDate;

    // --- FIX END ---

    try {
      // 4. Send the modified dataToSend object
      const response = await submitHarvest(dataToSend);
      setConfirmation(response.data.confirmationNumber);
    } catch (err) {
      setError(
        "Failed to submit report. Please check your data and try again."
      );
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate("/"); // Navigate home or to history
  };

  // Show confirmation screen
  if (confirmation) {
    return (
      <div className="confirmation-screen">
        <h2>Report Successful!</h2>
        <p>Your harvest has been recorded.</p>
        <h3>Your Confirmation Number is:</h3>
        <h1 style={{ color: "#2F5233" }}>{confirmation}</h1>
        <button
          className="form-button submit-btn"
          onClick={() => navigate("/my-history")}
        >
          View My Harvest History
        </button>
      </div>
    );
  }

  // Show the form
  return (
    <form onSubmit={handleSubmit} className="harvest-form-container">
      <div className="form-header">
        <h2>Report Your Harvest</h2>
        <p>Please provide accurate information about your harvest</p>
      </div>

      {error && <p className="error-message">{error}</p>}

      {/* --- MODIFIED ROW --- */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="harvestDate">Harvest Date *</label>
          <input
            type="date"
            id="harvestDate"
            name="harvestDate"
            value={formData.harvestDate}
            onChange={handleChange}
            required
          />
        </div>
        {/* --- FIELD ADDED HERE --- */}
        <div className="form-group">
          <label htmlFor="harvestTime">
            Harvest Time <span className="optional">- Optional</span>
          </label>
          <input
            type="time"
            id="harvestTime"
            name="harvestTime"
            value={formData.harvestTime}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="gameType">Game Type *</label>
          <select
            id="gameType"
            name="gameType"
            value={formData.gameType}
            onChange={handleChange}
            required
          >
            <option value="">Select game type</option>
            <option value="Big Game">Big Game</option>
            <option value="Small Game">Small Game</option>
            <option value="Furbearer">Furbearer</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="species">Species *</label>
          <select
            id="species"
            name="species"
            value={formData.species}
            onChange={handleChange}
            required
          >
            <option value="">Select species</option>
            <option value="White-tailed Deer">White-tailed Deer</option>
            <option value="Wild Turkey">Wild Turkey</option>
            <option value="Black Bear">Black Bear</option>
            <option value="Elk">Elk</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="wildlifeManagementUnit">
            Wildlife Management Unit (WMU) *
          </label>
          <select
            id="wildlifeManagementUnit"
            name="wildlifeManagementUnit"
            value={formData.wildlifeManagementUnit}
            onChange={handleChange}
            required
          >
            <option value="">Select WMU</option>
            <option value="1A">1A</option>
            <option value="1B">1B</option>
            <option value="2A">2A</option>
            <option value="2G">2G</option>
            <option value="4C">4C</option>
            {/* ... add all other WMUs ... */}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="county">County *</label>
          <select
            id="county"
            name="county"
            value={formData.county}
            onChange={handleChange}
            required
          >
            <option value="">Select County</option>
            <option value="Adams">Adams</option>
            <option value="Allegheny">Allegheny</option>
            <option value="Armstrong">Armstrong</option>
            <option value_comment="Beaver">Beaver</option>
            <option value="Bedford">Bedford</option>
            <option value="Centre">Centre</option>
            <option value="Dauphin">Dauphin</option>
            {/* ... add all other counties ... */}
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="sex">Sex *</label>
          <select
            id="sex"
            name="sex"
            value={formData.sex}
            onChange={handleChange}
            required
          >
            <option value="">Select sex</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Unknown">Unknown</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="harvestMethod">Harvest Method *</label>
          <select
            id="harvestMethod"
            name="harvestMethod"
            value={formData.harvestMethod}
            onChange={handleChange}
            required
          >
            <option value="">Select method</option>
            <option value="Firearm">Firearm</option>
            <option value="Archery">Archery</option>
            <option value="Crossbow">Crossbow</option>
            <option value="Muzzleloader">Muzzleloader</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="weight">
            Weight (lbs) <span className="optional">- Optional</span>
          </label>
          <input
            type="number"
            id="weight"
            name="weight"
            value={formData.weight}
            onChange={handleChange}
            placeholder="Enter weight"
          />
        </div>
        <div className="form-group">
          <label htmlFor="antlerPoints">
            Antler Points <span className="optional">- Optional</span>
          </label>
          <input
            type="number"
            id="antlerPoints"
            name="antlerPoints"
            value={formData.antlerPoints}
            onChange={handleChange}
            placeholder="Number of points"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group" style={{ flexBasis: "100%" }}>
          <label htmlFor="harvestLocation">Harvest Location *</label>
          <input
            type="text"
            id="harvestLocation"
            name="harvestLocation"
            value={formData.harvestLocation}
            onChange={handleChange}
            placeholder="e.g., State Game Lands 176, Private Property"
            required
          />
        </div>
      </div>

      {/* --- NEW ROW ADDED --- */}
      <div className="form-row">
        <div className="form-group" style={{ flexBasis: "1s00%" }}>
          <label htmlFor="licenseTagNumber">
            License Tag Number <span className="optional">- Optional</span>
          </label>
          <input
            type="text"
            id="licenseTagNumber"
            name="licenseTagNumber"
            value={formData.licenseTagNumber}
            onChange={handleChange}
            placeholder="Enter license tag number"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group" style={{ flexBasis: "100%" }}>
          <label htmlFor="additionalNotes">
            Additional Notes <span className="optional">- Optional</span>
          </label>
          <textarea
            id="additionalNotes"
            name="additionalNotes"
            value={formData.additionalNotes}
            onChange={handleChange}
            placeholder="Any additional information about your harvest"
          />
        </div>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="form-button cancel-btn"
          onClick={handleCancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="form-button submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit Harvest Report"}
        </button>
      </div>
    </form>
  );
};

export default HarvestForm;
