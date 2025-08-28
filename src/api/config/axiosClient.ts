import axios from "axios";
import { AppConfig } from "../../config";

const axiosClient = axios.create({
  baseURL: AppConfig.apiUrl,
  headers: { "Content-Type": "application/json" },
});

// Interceptor request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor response
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Xử lý error tập trung
    console.error(error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosClient;
