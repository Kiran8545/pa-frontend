import React, { useState, useEffect } from "react";
import { getHarvestReports } from "../services/adminService";

const AdminHarvests = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await getHarvestReports();
        setReports(res.data);
      } catch (err) {
        console.error("Error fetching harvest reports:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <p>Loading reports...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#1b4332" }}>Harvest Reports</h2>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "15px",
          background: "#fff",
        }}
      >
        <thead style={{ background: "#1b4332", color: "white" }}>
          <tr>
            <th style={{ padding: "8px" }}>ID</th>
            <th style={{ padding: "8px" }}>Hunter Email</th>
            <th style={{ padding: "8px" }}>License ID</th>
            <th style={{ padding: "8px" }}>Species</th>
            <th style={{ padding: "8px" }}>County</th>
            <th style={{ padding: "8px" }}>WMU</th>
            <th style={{ padding: "8px" }}>Harvest Time</th>
            <th style={{ padding: "8px" }}>Tag #</th>
            <th style={{ padding: "8px" }}>Status</th>
            <th style={{ padding: "8px" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports.length > 0 ? (
            reports.map((r) => (
              <tr key={r.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "8px" }}>{r.id}</td>
                <td style={{ padding: "8px" }}>{r.hunterEmail || "N/A"}</td>
                <td style={{ padding: "8px" }}>{r.licenseId || "N/A"}</td>
                <td style={{ padding: "8px" }}>{r.species}</td>
                <td style={{ padding: "8px" }}>{r.county}</td>
                <td style={{ padding: "8px" }}>{r.wildlifeManagementUnit}</td>
                <td style={{ padding: "8px" }}>
                  {r.harvestTime
                    ? new Date(r.harvestTime).toLocaleString()
                    : "-"}
                </td>
                <td style={{ padding: "8px" }}>{r.tagNumber || "-"}</td>
                <td style={{ padding: "8px" }}>{r.status || "Pending"}</td>
                <td style={{ padding: "8px" }}>
                  <button
                    style={{
                      background: "#2d6a4f",
                      color: "white",
                      border: "none",
                      padding: "5px 8px",
                      marginRight: "5px",
                      borderRadius: "4px",
                    }}
                  >
                    View
                  </button>
                  <button
                    style={{
                      background: "#40916c",
                      color: "white",
                      border: "none",
                      padding: "5px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    Approve
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="10"
                style={{ textAlign: "center", padding: "12px", color: "#555" }}
              >
                No harvest reports found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminHarvests;
