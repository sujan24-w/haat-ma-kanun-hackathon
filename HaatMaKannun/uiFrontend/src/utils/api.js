import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  if (storedUser && storedUser.token) {
    config.headers.Authorization = `Bearer ${storedUser.token}`;
  }
  return config;
});

export default api;
