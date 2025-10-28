import React, { useState } from "react";
import { submitHarvest } from "../services/harvestService";
import { useNavigate } from "react-router-dom";

function HarvestForm() {
  const [step, setStep] = useState(1);
  const [species, setSpecies] = useState("White-tailed Deer");
  const [sex, setSex] = useState("");
  const [county, setCounty] = useState("");
  const [wmu, setWMU] = useState("");
  const [date, setDate] = useState("");
  const [tagNumber, setTagNumber] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async () => {
    try {
      console.log("Submitting harvest data:", {
        species,
        sex,
        county,
        wildlifeManagementUnit: wmu, // 🔹 match backend field
        harvestTime: date, // 🔹 match backend field
        licenseTagNumber: tagNumber, // 🔹 match backend field
      });

      const response = await submitHarvest({
        species,
        sex,
        county,
        wildlifeManagementUnit: wmu, // match backend property name
        harvestTime: date,
        licenseTagNumber: tagNumber,
      });

      console.log("Response:", response.data);
      setSubmitted(true);
    } catch (err) {
      console.error("Submit failed:", err);
      setError(
        "Failed to submit report. Please check your data and try again."
      );
    }
  };

  if (submitted) {
    return (
      <div>
        <h2>Report Submitted Successfully!</h2>
        <button onClick={() => (window.location.href = "/my-history")}>
          View My History
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>Hunter's Portal</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {step === 1 && (
        <div>
          <h3>Step 1: What did you harvest?</h3>
          <label>
            Species:
            <select
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
            >
              <option>White-tailed Deer</option>
              <option>Black Bear</option>
              <option>Elk</option>
              <option>Wild Turkey</option>
            </select>
          </label>
          <label>
            Sex:
            <input
              type="radio"
              value="Male"
              checked={sex === "Male"}
              onChange={(e) => setSex(e.target.value)}
            />{" "}
            Male
            <input
              type="radio"
              value="Female"
              checked={sex === "Female"}
              onChange={(e) => setSex(e.target.value)}
            />{" "}
            Female
          </label>
          <br />
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3>Step 2: When and where?</h3>
          <label>
            Date and Time:
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label>
            County:
            <select value={county} onChange={(e) => setCounty(e.target.value)}>
              <option value="">Select County</option>
              <option value="Dauphin">Dauphin</option>
              <option value="York">York</option>
              <option value="Lancaster">Lancaster</option>
            </select>
          </label>
          <label>
            WMU:
            <select value={wmu} onChange={(e) => setWMU(e.target.value)}>
              <option value="">Select WMU</option>
              <option value="WMU 5A">WMU 5A</option>
              <option value="WMU 4C">WMU 4C</option>
              <option value="WMU 2G">WMU 2G</option>
            </select>
          </label>
          <br />
          <button onClick={prevStep}>Back</button>
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h3>Step 3: Which tag?</h3>
          <label>
            License Tag Number:
            <input
              type="text"
              value={tagNumber}
              onChange={(e) => setTagNumber(e.target.value)}
            />
          </label>
          <br />
          <button onClick={prevStep}>Back</button>
          <button onClick={nextStep}>Next</button>
        </div>
      )}

      {step === 4 && (
        <div>
          <h3>Step 4: Review & Submit</h3>
          <p>
            <strong>Species:</strong> {species} ({sex})
          </p>
          <p>
            <strong>Time:</strong> {date}
          </p>
          <p>
            <strong>Location:</strong> {county}, {wmu}
          </p>
          <p>
            <strong>Tag:</strong> {tagNumber}
          </p>
          <button onClick={handleSubmit}>Submit Report</button>
          <button onClick={prevStep}>Back</button>
        </div>
      )}
    </div>
  );
}

export default HarvestForm;
