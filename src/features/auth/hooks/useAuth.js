import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authService } from "@/api/authService";
import { useAuthStore } from "@/store/authStore";

// Các route không cần check auth
const PUBLIC_PATHS = ["/login", "/register", "/forgot-password"];

export function useInitAuth() {
    const { setUser, setInitialized } = useAuthStore();
    const location = useLocation();

    const isPublicPage = PUBLIC_PATHS.some((p) => location.pathname.startsWith(p));

    const query = useQuery({
        queryKey: ["auth", "me"],
        queryFn: authService.getMe,
        enabled: !isPublicPage,       // ← không gọi khi đang ở trang login
        retry: false,
        staleTime: Infinity,
        refetchOnWindowFocus: false,  // ← tắt refetch khi focus lại tab
        refetchOnReconnect: false,    // ← tắt refetch khi reconnect
    });

    useEffect(() => {
        // Nếu là public page, set initialized ngay để ProtectedRoute không spinner
        if (isPublicPage) {
            setInitialized();
            return;
        }

        if (query.isSuccess) {
            setUser(query.data?.data?.user ?? null);
            setInitialized();
        }
        if (query.isError) {
            setUser(null);
            setInitialized();
        }
    }, [query.isSuccess, query.isError, query.data, isPublicPage, setUser, setInitialized]);

    return query;
}

export function useLogin() {
    const { setUser } = useAuthStore();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: authService.login,
        onSuccess: (res) => {
            const user = res.data;
            setUser(user);
            queryClient.setQueryData(["auth", "me"], { data: { user } });

            try {
                const channel = new BroadcastChannel("auth");
                channel.postMessage({ type: "LOGIN" });
                channel.close();
            } catch { /* ignore */ }
        },
    });
}

export function useLogout() {
    const { clearAuth } = useAuthStore();
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: authService.logout,
        onSettled: () => {
            clearAuth();
            // Xóa cache auth/me để không refetch khi quay lại
            queryClient.removeQueries({ queryKey: ["auth", "me"] });
            queryClient.clear();

            try {
                const channel = new BroadcastChannel("auth");
                channel.postMessage({ type: "LOGOUT" });
                channel.close();
            } catch { /* ignore */ }

            navigate("/login", { replace: true });
        },
    });
}