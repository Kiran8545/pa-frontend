import React, { useEffect, useState } from "react";
import { getMyHarvestHistory, deleteHarvest } from "../services/harvestService";

function HarvestHistory() {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");

  // ✅ Fetch reports when component mounts
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await getMyHarvestHistory();
        console.log("📥 Harvest history fetched:", response.data);
        setReports(response.data || []);
      } catch (err) {
        console.error("❌ Failed to load history:", err);
        setError(
          "Failed to load your harvest history. Please try again later."
        );
      }
    };
    fetchReports();
  }, []);

  // ✅ Optional delete handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    try {
      await deleteHarvest(id);
      setReports((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error("❌ Failed to delete record:", err);
      setError("Failed to delete this record. Please try again.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Harvest History</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {reports.length === 0 ? (
        <p>No harvest reports found.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{
            marginTop: "20px",
            borderCollapse: "collapse",
            width: "100%",
            textAlign: "left",
          }}
        >
          <thead style={{ backgroundColor: "#e0e0e0" }}>
            <tr>
              <th>Species</th>
              <th>Sex</th>
              <th>County</th>
              <th>WMU</th>
              <th>Date & Time</th>
              <th>Tag Number</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td>{r.species}</td>
                <td>{r.sex}</td>
                <td>{r.county}</td>
                <td>{r.wildlifeManagementUnit}</td>
                <td>{r.harvestTime}</td>
                <td>{r.licenseTagNumber}</td>
                <td>
                  <button
                    onClick={() => handleDelete(r.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default HarvestHistory;
