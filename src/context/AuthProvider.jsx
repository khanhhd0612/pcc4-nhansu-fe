import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useInitAuth } from "@/features/auth/hooks/useAuth";
import { useQueryClient } from "@tanstack/react-query";
import { authService } from "@/api/authService";

export default function AuthProvider({ children }) {
    const navigate = useNavigate();
    const { clearAuth, setUser, setInitialized } = useAuthStore();
    const queryClient = useQueryClient();

    useInitAuth();

    useEffect(() => {
        let channel;
        try {
            channel = new BroadcastChannel("auth");
            channel.onmessage = async (event) => {
                if (event.data.type === "LOGOUT") {
                    clearAuth();
                    queryClient.clear();
                    navigate("/login", { replace: true });
                }
                if (event.data.type === "LOGIN") {
                    try {
                        const res = await authService.getMe();
                        const user = res.data?.user ?? null;
                        setUser(user);
                        setInitialized();
                        queryClient.setQueryData(["auth", "me"], res);
                    } catch { /* ignore */ }
                }
            };
        } catch { /* BroadcastChannel không hỗ trợ */ }

        return () => { try { channel?.close(); } catch { /* ignore */ } };
    }, [navigate, clearAuth, setUser, setInitialized, queryClient]);

    return children;
}