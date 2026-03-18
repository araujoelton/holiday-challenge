import axios from "axios";
import { tokenStorage } from "@/services/tokenStorage";

const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "https://localhost:7215";

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
