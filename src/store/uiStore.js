import { create } from "zustand";

export const useUiStore = create((set) => ({
    sidebarCollapsed: false,
    isDark: localStorage.getItem("darkMode") === "true",

    toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

    toggleDark: () =>
        set((state) => {
            const next = !state.isDark;

            if (next) {
                document.documentElement.classList.add("dark");
                localStorage.setItem("darkMode", "true");
            } else {
                document.documentElement.classList.remove("dark");
                localStorage.setItem("darkMode", "false");
            }

            return { isDark: next };
        }),
}));
