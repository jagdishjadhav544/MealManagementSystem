import axios from "axios";

// Base URL of our .NET API
const api = axios.create({
  baseURL: "https://localhost:7053/api",
});

// Attach the JWT token to every request automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;