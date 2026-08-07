import axios from "axios";
import { getToken, removeToken } from "@/utils/auth";
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});



apiClient.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = getToken();
      console.log(getToken());
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);


apiClient.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      error.response?.status === 401 &&
      typeof window !== "undefined" &&
      window.location.pathname !== "/auth/login"
    ) {
      removeToken();
      window.location.href = "/auth/login";
    }

    return Promise.reject(error);
  }
);

export default apiClient;