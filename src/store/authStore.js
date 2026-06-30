import { create } from "zustand";

export const useAuthStore = create((set) => ({
    user: null,
    isAuthenticated: false,
    isInitialized: false,

    setUser: (user) => set({ user, isAuthenticated: !!user, isInitialized: true }),

    setInitialized: () => set({ isInitialized: true }),

    clearAuth: () => set({ user: null, isAuthenticated: false, isInitialized: true }),
}));