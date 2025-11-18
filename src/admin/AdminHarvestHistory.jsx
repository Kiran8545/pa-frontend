// src/admin/AdminHarvestHistory.jsx
import React, { useEffect, useState } from "react";
import { getMyHarvestHistory, deleteHarvest } from "../services/harvestService";
import { useNavigate } from "react-router-dom";

export default function AdminHarvestHistory() {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [error, setError] = useState("");

  // Fetch admin’s own harvest reports
  useEffect(() => {
    const load = async () => {
      try {
        const res = await getMyHarvestHistory();
        setReports(res.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load harvest history.");
      }
    };
    load();
  }, []);

  // Delete report
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this record?")) return;
    try {
      await deleteHarvest(id);
      setReports((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete report.");
    }
  };

  return (
    <div className="history-wrapper">
      <div className="history-header">
        <h2>My Harvest History</h2>

        {/* NEW HARVEST BUTTON */}
        <button
          className="new-report-btn"
          onClick={() => navigate("/admin/report")}
        >
          + New Harvest Report
        </button>
      </div>

      {/* EMPTY STATE */}
      {reports.length === 0 ? (
        <div className="history-empty-box">
          <p>No harvest reports found.</p>

          <button
            className="submit-first-btn"
            onClick={() => navigate("/admin/report")}
          >
            Submit Your First Report
          </button>
        </div>
      ) : (
        <table className="history-table">
          <thead>
            <tr>
              <th>Species</th>
              <th>Sex</th>
              <th>County</th>
              <th>WMU</th>
              <th>Date</th>
              <th>Tag #</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {reports.map((r) => (
              <tr key={r.id}>
                <td>{r.species}</td>
                <td>{r.sex}</td>
                <td>{r.county}</td>
                <td>{r.wildlifeManagementUnit}</td>
                <td>{new Date(r.harvestTime).toLocaleDateString()}</td>
                <td>{r.licenseTagNumber || "-"}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(r.id)}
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
