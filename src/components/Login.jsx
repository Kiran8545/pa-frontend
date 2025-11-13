import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import "./Login.css"; // We will create this file next
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await login({ email, password });
      // The AuthContext will handle navigation
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-box">
        <div className="login-header">
          <div className="logo-circle">PGC</div>
          <h2>Pennsylvania Game Commission</h2>
          <p>Harvest Reporting Portal</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {error && <p className="error-message">{error}</p>}

          <div className="form-group">
            <label htmlFor="email">Email or Hunter ID</label>
            <input
              type="text"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email or hunter ID"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? "Signing In..." : "Sign In"}
          </button>

          <div className="demo-note">
            <p>Demo credentials: Any email/password combination will work</p>
          </div>
        </form>

        <div className="login-footer">
          <a href="#">Forgot Password?</a>
          <button
            type="button"
            className="register-btn"
            onClick={() => navigate("/register")}
          >
            Register
          </button>
          <a href="#">Help & Support</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
