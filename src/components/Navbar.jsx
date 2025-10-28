import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#2E8B57",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "30px",
      }}
    >
      <Link
        to="/"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
      >
        Home
      </Link>
      <Link
        to="/report-harvest"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
      >
        Report Harvest
      </Link>
      <Link
        to="/my-history"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
      >
        My History
      </Link>
    </nav>
  );
}

export default Navbar;
