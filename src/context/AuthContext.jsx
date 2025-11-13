import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginService } from "../services/authService";
import apiClient from "../api/axiosConfig";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔹 Restore session from localStorage on app load
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const username = localStorage.getItem("username");

    if (token && role && username) {
      setUser({ token, role, username });
      setIsAuthenticated(true); // ✅ Ensure isAuthenticated syncs correctly
    } else {
      setIsAuthenticated(false);
    }

    setLoading(false); // ✅ Always end loading phase
  }, []);

  // 🔹 Login handler
  const login = async (credentials) => {
    try {
      const response = await loginService(credentials);
      const { token, email, roles } = response.data;

      const role =
        roles && roles.length > 0 ? roles[0].replace("ROLE_", "") : "USER";

      // Save to localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("username", email);

      // Update context state
      setUser({ token, role, username: email });
      setIsAuthenticated(true);

      // Redirect based on role
      if (role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login failed:", error);
      throw new Error("Login failed. Please check your credentials.");
    } finally {
      setLoading(false); // ✅ Ensure loading ends after login attempt
    }
  };

  // 🔹 Logout handler
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    navigate("/login");
  };

  // 🔹 Provide values to the app
  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook
export const useAuth = () => useContext(AuthContext);
