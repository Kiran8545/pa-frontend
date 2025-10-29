import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  // Add your real logout logic here
  const handleLogout = (e) => {
    e.preventDefault();
    console.log("Logout clicked");
    // Example:
    // localStorage.removeItem('token');
    // navigate('/login');
  };

  const navStyle = {
    display: "flex",
    justifyContent: "center", // Centers the links
    alignItems: "center",
    backgroundColor: "#2F5233", // Dark green from your new design
    padding: "1rem",
    color: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  };

  const linkStyle = {
    color: "white",
    margin: "0 15px", // Spacing between links
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "1rem",
    padding: "8px 12px",
    borderRadius: "4px",
    transition: "background-color 0.2s",
  };

  const hoverStyle = (e) => {
    e.target.style.backgroundColor = "#244027"; // Darker green on hover
  };

  const unHoverStyle = (e) => {
    e.target.style.backgroundColor = "transparent";
  };

  return (
    <nav style={navStyle}>
      {/* The "Hunter's Portal" title is gone in the new design, only links */}
      <div>
        <Link
          to="/"
          style={linkStyle}
          onMouseEnter={hoverStyle}
          onMouseLeave={unHoverStyle}
        >
          Home
        </Link>
        <Link
          to="/report-harvest"
          style={linkStyle}
          onMouseEnter={hoverStyle}
          onMouseLeave={unHoverStyle}
        >
          Report Harvest
        </Link>
        <Link
          to="/my-history"
          style={linkStyle}
          onMouseEnter={hoverStyle}
          onMouseLeave={unHoverStyle}
        >
          My History
        </Link>
        <a
          href="/logout"
          onClick={handleLogout}
          style={linkStyle}
          onMouseEnter={hoverStyle}
          onMouseLeave={unHoverStyle}
        >
          Logout
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
