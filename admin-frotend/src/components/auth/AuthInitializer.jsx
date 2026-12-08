
import { useEffect, useRef } from "react";

import useAuth from "@/hooks/useAuth";
import {
    refreshSession,
    fetchAdminProfile,
} from "@/store/authSlice";

export default function AuthInitializer({ children }) {
    const started = useRef(false);
    const setInitialized = useAuth(
        (state) => state.setInitialized
    );
    const logout = useAuth(
        (state) => state.logout
    );

    useEffect(() => {
        if (started.current) return;

        started.current = true;

        const initializeAuth = async () => {
            try {
                await refreshSession();
                await fetchAdminProfile();
            } catch (error) {
                logout();
            } finally {
                setInitialized(true);
            }
        };

        initializeAuth();
    }, [logout, setInitialized]);

    return children;
}
