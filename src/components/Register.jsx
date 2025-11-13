import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../api/axiosConfig";
import "./Login.css"; // reuse same style as Login if you want

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    licenseId: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.licenseId.trim()) {
      setError("License ID is required to register.");
      return;
    }

    try {
      const res = await apiClient.post("/auth/register", formData);
      if (res.status === 200) {
        alert("Registration successful! You can now log in.");
        navigate("/login");
      }
    } catch (err) {
      console.error("Registration failed:", err);
      setError(err.response?.data || "An error occurred during registration.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Hunter Registration</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </div>

          <div className="form-group">
            <label>License ID</label>
            <input
              type="text"
              name="licenseId"
              required
              value={formData.licenseId}
              onChange={handleChange}
              placeholder="Enter valid license number (e.g., CID-1234567)"
            />
          </div>

          <button type="submit" className="btn">
            Register
          </button>
        </form>

        <p className="redirect-text">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")}>Login here</span>
        </p>
      </div>
    </div>
  );
};

export default Register;
