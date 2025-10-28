import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // <-- 1. IMPORT

function Navbar() {
  // --- 2. GET AUTH STATE AND FUNCTIONS ---
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Clears token from localStorage
    navigate("/login"); // Redirects to login page
  };

  // --- 3. DEFINE SHARED STYLES ---
  const linkStyle = {
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
  };

  const buttonStyle = {
    ...linkStyle,
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: 0,
    fontFamily: "inherit", // Make it look like the links
    fontSize: "inherit", // Make it look like the links
  };

  return (
    <nav
      style={{
        backgroundColor: "#2E8B57", // Your original style
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "30px",
      }}
    >
      <Link to="/" style={linkStyle}>
        Home
      </Link>

      {/* --- 4. SHOW LINKS BASED ON AUTH --- */}
      {isAuthenticated ? (
        // --- USER IS LOGGED IN ---
        <>
          <Link to="/report-harvest" style={linkStyle}>
            Report Harvest
          </Link>
          <Link to="/my-history" style={linkStyle}>
            My History
          </Link>
          <button onClick={handleLogout} style={buttonStyle}>
            Logout
          </button>
        </>
      ) : (
        // --- USER IS LOGGED OUT ---
        <Link to="/login" style={linkStyle}>
          Login
        </Link>
      )}
    </nav>
  );
}

export default Navbar;
