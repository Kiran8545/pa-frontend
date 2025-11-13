import axios from "axios";

// Your Spring Boot backend login endpoint
const API_URL = "http://localhost:8090/api/auth/login";

/**
 * Logs in the user and returns a token.
 * Your backend should return a response like: { "token": "...", "username": "John Hunter" }
 */
export const login = (credentials) => {
  return axios.post(API_URL, credentials);
};

// You can add a register function here later
// export const register = (userData) => axios.post('http://localhost:8080/auth/register', userData);
