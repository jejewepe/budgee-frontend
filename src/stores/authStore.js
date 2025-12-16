import { defineStore } from "pinia";
import { apiGuest, apiAuth, setAuthToken, clearAuthToken } from "@/lib/api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    token: localStorage.getItem("token"),
    user: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(email, password) {
      const res = await apiGuest.post("/login", { email, password });

      this.token = res.data.token;
      this.user = res.data.user;

      localStorage.setItem("token", this.token);
      setAuthToken(this.token);
    },

    async register(name, email, password) {
      await apiGuest.post("/register", { name, email, password });
      await this.login(email, password); // auto-login
    },

    async logout() {
      try {
        await apiAuth.post("/logout");
      } catch {}

      this.token = null;
      this.user = null;

      localStorage.removeItem("token");
      clearAuthToken();
    },
    async fetchUser() {
      if (!this.token) return;

      try {
        const res = await apiAuth.get("/me");
        this.user = res.data;
      } catch (e) {
        // token invalid / expired → cleanup
        this.token = null;
        this.user = null;
        localStorage.removeItem("token");
        clearAuthToken();
      }
    }

  },
});
