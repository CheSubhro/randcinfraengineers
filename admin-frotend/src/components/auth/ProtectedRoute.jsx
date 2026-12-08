
import { Navigate } from "react-router-dom";
import useAuth from "@/hooks/useAuth";

export default function ProtectedRoute({ children }) {
    const isAuthenticated = useAuth(
        (state) => state.isAuthenticated
    );

    const isInitialized = useAuth(
        (state) => state.isInitialized
    );

    if (!isInitialized) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto size-8 animate-spin rounded-full border-4 border-slate-300 border-t-slate-800" />
                    <p className="mt-4 text-sm font-medium text-slate-500">
                        Checking your session...
                    </p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return children;
}
