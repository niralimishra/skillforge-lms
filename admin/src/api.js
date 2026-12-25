import axios from "axios";

export const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5105/api";

const api = axios.create({
  baseURL: API_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const uploadImage = async (
  file,
  { fieldName = "file", timeout = 30000, signal } = {}
) => {
  const formData = new FormData();
  // Fixed C01 & C02: Use expected multipart field name ('file') + longer timeout.
  formData.append(fieldName, file);

  const res = await api.post("/upload", formData, {
    timeout,
    ...(signal ? { signal } : {}),
  });

  return res.data.url;
};
export default api;
