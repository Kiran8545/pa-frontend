import axios from "axios";

// 1. Create the axios instance
const apiClient = axios.create({
  // Your docker-compose.yml exposes the backend on port 8090
  baseURL: "http://localhost:8090",
});

// 2. Create an interceptor to add the token to every request
apiClient.interceptors.request.use(
  (config) => {
    // Get the token from local storage
    const token = localStorage.getItem("authToken");

    if (token) {
      // If the token exists, add it to the Authorization header
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
