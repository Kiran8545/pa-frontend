// src/admin/AdminHarvests.jsx
import React, { useState, useEffect, useMemo } from "react";
import { getHarvestReports } from "../services/adminService";
import "./Admin.css";

const AdminHarvests = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  // ---- FILTER / SEARCH STATE ----
  const [searchTerm, setSearchTerm] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState("All");
  const [wmuFilter, setWmuFilter] = useState("All");
  const [countyFilter, setCountyFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");

  // ---- SORT STATE ----
  const [sortConfig, setSortConfig] = useState({
    key: "harvestTime",
    direction: "desc",
  });

  useEffect(() => {
    (async () => {
      try {
        const res = await getHarvestReports();

        // 🔥 ADD THIS LINE — see real backend JSON
        console.log("ADMIN REPORTS JSON:", res.data);

        setReports(res.data || []);
      } catch (err) {
        console.error("Error fetching harvest reports:", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // ---- OPTIONS FOR FILTER DROPDOWNS (derived from data) ----
  const speciesOptions = useMemo(
    () => [
      "All",
      ...Array.from(new Set(reports.map((r) => r.species).filter(Boolean))),
    ],
    [reports]
  );

  const wmuOptions = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(reports.map((r) => r.wildlifeManagementUnit).filter(Boolean))
      ),
    ],
    [reports]
  );

  const countyOptions = useMemo(
    () => [
      "All",
      ...Array.from(new Set(reports.map((r) => r.county).filter(Boolean))),
    ],
    [reports]
  );

  const methodOptions = useMemo(
    () => [
      "All",
      ...Array.from(
        new Set(reports.map((r) => r.harvestMethod || r.method).filter(Boolean))
      ),
    ],
    [reports]
  );

  // ---- SORT HANDLER ----
  const requestSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        // toggle direction
        return {
          key,
          direction: prev.direction === "asc" ? "desc" : "asc",
        };
      }
      return { key, direction: "asc" };
    });
  };

  // ---- SORTED DATA ----
  const sortedReports = useMemo(() => {
    const data = [...reports];

    const { key, direction } = sortConfig;

    data.sort((a, b) => {
      let aVal = a[key];
      let bVal = b[key];

      // some keys are nested / aliases
      if (key === "hunterId") {
        aVal = a.hunterId || a.hunterLicenseId || a.hunter?.id || "";
        bVal = b.hunterId || b.hunterLicenseId || b.hunter?.id || "";
      }

      if (key === "harvestTime") {
        aVal = a.harvestTime ? new Date(a.harvestTime) : 0;
        bVal = b.harvestTime ? new Date(b.harvestTime) : 0;
      }

      if (aVal == null) aVal = "";
      if (bVal == null) bVal = "";

      if (aVal < bVal) return direction === "asc" ? -1 : 1;
      if (aVal > bVal) return direction === "asc" ? 1 : -1;
      return 0;
    });

    return data;
  }, [reports, sortConfig]);

  // ---- FILTER + SEARCH ----
  const filteredReports = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    return sortedReports.filter((r) => {
      // live search across multiple fields
      const matchesSearch =
        term === "" ||
        [
          r.hunterId,
          r.hunterEmail,
          r.licenseTagNumber,
          r.confirmationNumber,
          r.species,
          r.wildlifeManagementUnit,
          r.county,
          r.harvestMethod,
          r.method,
          r.status,
        ]
          .filter(Boolean)
          .some((val) => String(val).toLowerCase().includes(term));

      const matchesSpecies =
        speciesFilter === "All" || r.species === speciesFilter;

      const matchesWmu =
        wmuFilter === "All" || r.wildlifeManagementUnit === wmuFilter;

      const matchesCounty = countyFilter === "All" || r.county === countyFilter;

      const methodValue = r.harvestMethod || r.method;
      const matchesMethod =
        methodFilter === "All" || methodValue === methodFilter;

      return (
        matchesSearch &&
        matchesSpecies &&
        matchesWmu &&
        matchesCounty &&
        matchesMethod
      );
    });
  }, [
    sortedReports,
    searchTerm,
    speciesFilter,
    wmuFilter,
    countyFilter,
    methodFilter,
  ]);

  const clearFilters = () => {
    setSearchTerm("");
    setSpeciesFilter("All");
    setWmuFilter("All");
    setCountyFilter("All");
    setMethodFilter("All");
    setSortConfig({ key: "harvestTime", direction: "desc" });
  };

  if (loading) {
    return <div className="admin-page-wrapper">Loading reports...</div>;
  }

  return (
    <div className="admin-page-wrapper">
      {/* FILTERS */}
      <div className="filters-card clean-filters">
        <div className="filters-title">
          <span className="filter-icon">🔍</span>
          <h2>Filters & Search</h2>
        </div>

        <div className="filters-grid">
          <input
            className="filter-input"
            type="text"
            placeholder="Search hunter ID, species, county..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            className="filter-select"
            value={speciesFilter}
            onChange={(e) => setSpeciesFilter(e.target.value)}
          >
            {speciesOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "All" ? "All Species" : opt}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={wmuFilter}
            onChange={(e) => setWmuFilter(e.target.value)}
          >
            {wmuOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "All" ? "All WMUs" : opt}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={countyFilter}
            onChange={(e) => setCountyFilter(e.target.value)}
          >
            {countyOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "All" ? "All Counties" : opt}
              </option>
            ))}
          </select>

          <select
            className="filter-select"
            value={methodFilter}
            onChange={(e) => setMethodFilter(e.target.value)}
          >
            <option value="All">All Methods</option>
            {methodOptions
              .filter((opt) => opt !== "All")
              .map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
          </select>

          <button className="clear-filters-btn" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="harvest-table-card">
        <table className="modern-harvest-table">
          <thead>
            <tr>
              <th onClick={() => requestSort("harvestTime")}>
                Date{" "}
                {sortConfig.key === "harvestTime"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th onClick={() => requestSort("hunterId")}>
                Hunter ID{" "}
                {sortConfig.key === "hunterId"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th onClick={() => requestSort("species")}>
                Species{" "}
                {sortConfig.key === "species"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th onClick={() => requestSort("wildlifeManagementUnit")}>
                WMU{" "}
                {sortConfig.key === "wildlifeManagementUnit"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th onClick={() => requestSort("county")}>
                County{" "}
                {sortConfig.key === "county"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th onClick={() => requestSort("harvestMethod")}>
                Method{" "}
                {sortConfig.key === "harvestMethod"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th>Tag #</th>
              <th onClick={() => requestSort("status")}>
                Status{" "}
                {sortConfig.key === "status"
                  ? sortConfig.direction === "asc"
                    ? "↑"
                    : "↓"
                  : "↕"}
              </th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredReports.map((report) => (
              <tr key={report.id}>
                <td>
                  {report.harvestTime
                    ? new Date(report.harvestTime).toLocaleDateString()
                    : "-"}
                </td>
                <td>
                  {report.hunterId ||
                    report.hunterLicenseId ||
                    report.hunterEmail ||
                    "-"}
                </td>
                <td>{report.species}</td>
                <td>{report.wildlifeManagementUnit}</td>
                <td>{report.county}</td>
                <td>{report.harvestMethod || report.method}</td>
                <td>{report.licenseTagNumber || report.tagNumber || "-"}</td>
                <td>
                  <span className="status-pill">
                    {report.status || "Pending"}
                  </span>
                </td>
                <td className="actions-cell">
                  {/* hook up your View / Approve later */}
                  <button className="table-icon-btn">👁</button>
                  <button className="table-icon-btn danger">✔</button>
                </td>
              </tr>
            ))}

            {filteredReports.length === 0 && (
              <tr>
                <td
                  colSpan={9}
                  style={{ textAlign: "center", padding: "16px" }}
                >
                  No reports match your filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminHarvests;
