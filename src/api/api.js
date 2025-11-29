// src/api/api.js
import axios from "axios";
import { useAuthStore } from "@/store/authStore";

export const API = axios.create({
  baseURL: "https://faq-crud.onrender.com/api", // o'zgartiring kerak bo'lsa
});

// Har so'rovga token qo'shamiz
API.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
