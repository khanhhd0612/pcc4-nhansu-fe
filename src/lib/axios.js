import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
    timeout: 10_000,
    withCredentials: true,
});

let isRefreshing = false;
let pendingQueue = [];

function processQueue(error) {
    pendingQueue.forEach((p) => (error ? p.reject(error) : p.resolve()));
    pendingQueue = [];
}

async function redirectToLogin() {
    const { useAuthStore } = await import("@/store/authStore");
    useAuthStore.getState().clearAuth();
    try {
        const channel = new BroadcastChannel("auth");
        channel.postMessage({ type: "LOGOUT" });
        channel.close();
    } catch { /* ignore */ }
    window.location.href = "/login";
}


api.interceptors.response.use(
    (response) => response.data,

    async (error) => {
        const originalRequest = error.config;
        const status = error.response?.status;

        const isRefreshEndpoint = originalRequest.url?.includes("/auth/refresh");
        const alreadyRetried = originalRequest._retry;

        if (status !== 401 || isRefreshEndpoint || alreadyRetried) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        if (isRefreshing) {
            return new Promise((resolve, reject) => {
                pendingQueue.push({ resolve, reject });
            }).then(() => api(originalRequest));
        }

        isRefreshing = true;

        try {
            await axios.post(
                `${import.meta.env.VITE_API_BASE_URL || "/api"}/auth/refresh`,
                {},
                { withCredentials: true }
            );

            processQueue(null);
            return api(originalRequest);
        } catch (refreshError) {
            processQueue(refreshError);
            await redirectToLogin();
            return Promise.reject(refreshError);
        } finally {
            isRefreshing = false;
        }
    }
);

export default api;