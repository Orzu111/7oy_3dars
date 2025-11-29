// src/store/authStore.js
import { create } from "zustand";
import axios from "axios";

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  loading: false,
  error: null,

  login: async (username, password) => {
    try {
      set({ loading: true, error: null });
      // demo endpoint; loyihangiz endpointini kiriting
      const res = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password,
      });
      set({ user: res.data, token: res.data.token, loading: false });
    } catch (err) {
      set({ error: "Login failed", loading: false });
    }
  },

  logout: () => set({ user: null, token: null }),
}));
