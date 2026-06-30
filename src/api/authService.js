import api from "@/lib/axios";

export const authService = {
    login: (credentials) => api.post("/auth/login", credentials),

    logout: () => api.post("/auth/logout"),

    refresh: () => api.post("/auth/refresh"),

    getMe: () => api.get("/auth/me"),
};