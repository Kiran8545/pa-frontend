import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginService } from "../services/authService"; // 1. Import your service

// Create the context
const AuthContext = createContext(null);

// Create the provider component
export function AuthProvider({ children }) {
  // 2. Store a 'user' object instead of just a token
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // 🔹 On app load, check for user data
  useEffect(() => {
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username"); // <-- Also get username
    if (token && username) {
      setUser({ token, username });
    }
  }, []);

  // 🔹 Login handler - now performs the API call
  const login = async (credentials) => {
    try {
      // 3. Call your auth service
      // We expect the backend to return { token: "...", username: "..." }
      const response = await loginService(credentials);

      const { token, username } = response.data;

      // 4. Store both token and username
      localStorage.setItem("token", token);
      localStorage.setItem("username", username);
      setUser({ token, username });

      navigate("/"); // Redirect to home page (or /report-harvest if you prefer)
    } catch (error) {
      console.error("Login failed:", error);
      // Let the login page handle the error display
      throw new Error("Login failed. Please check your credentials.");
    }
  };

  // 🔹 Logout handler - clears all user data
  const logout = () => {
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("username"); // <-- Also remove username
    navigate("/login");
  };

  // 🔹 Provide these values to the rest of the app
  const value = {
    user, // <-- Pass the full user object
    login,
    logout,
    isAuthenticated: !!user, // <-- Check if user object exists
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to access auth context easily
export const useAuth = () => useContext(AuthContext);
