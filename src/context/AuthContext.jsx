import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Create the context
const AuthContext = createContext(null);

// Create the provider component
export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const navigate = useNavigate();

  // 🔹 On app load, check local storage for an existing token
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // 🔹 Login handler — store token and redirect
  const login = (newToken) => {
    setToken(newToken);
    localStorage.setItem("token", newToken); // use consistent key name
    navigate("/report-harvest"); // redirect to the harvest form after login
  };

  // 🔹 Logout handler — clear token and redirect
  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  // 🔹 Provide these values to the rest of the app
  const value = {
    token,
    login,
    logout,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Custom hook to access auth context easily
export const useAuth = () => useContext(AuthContext);
