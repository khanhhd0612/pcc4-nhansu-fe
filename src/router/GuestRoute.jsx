import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

export default function GuestRoute({ children }) {
    const { isAuthenticated, isInitialized } = useAuthStore();

    if (!isInitialized) return null;

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return children;
}