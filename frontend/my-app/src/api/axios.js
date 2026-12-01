import axios from "axios";

// CRA's dev server proxies "/api" to the backend (see "proxy" in package.json),
// and in production you should set REACT_APP_API_URL to your deployed backend URL.
const apiUrl = process.env.REACT_APP_API_URL;
const api = axios.create({
  baseURL: apiUrl
    ? (apiUrl.replace(/\/$/, "").endsWith("/api") ? apiUrl.replace(/\/$/, "") : `${apiUrl.replace(/\/$/, "")}/api`)
    : "/api",
});

// Attach the JWT (if we have one) to every request automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
