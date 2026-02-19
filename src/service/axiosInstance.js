import axios from "axios";

const api = axios.create({
  baseURL: "https://lunora-backend.vercel.app/api/v1",
});

// Request Interceptor Runs before request goes to serve
api.interceptors.request.use(
   // config is the full request configuration object.
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor Runs before response goes to your code
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
