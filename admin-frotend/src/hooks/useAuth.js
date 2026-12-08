
import { create } from "zustand";

const useAuth = create((set) => ({
    user: null,
    token: null,
    isAuthenticated: false,
    isInitialized: false,

    setAuth: (user, token) =>
        set({
            user,
            token,
            isAuthenticated: Boolean(user && token),
            isInitialized: true,
        }),

    setToken: (token) =>
        set({
            token,
            isAuthenticated: Boolean(token),
        }),

    setUser: (user) =>
        set({
            user,
            isAuthenticated: Boolean(user),
        }),

    setInitialized: (value) =>
        set({ isInitialized: value }),

    logout: () =>
        set({
            user: null,
            token: null,
            isAuthenticated: false,
            isInitialized: true,
        }),
}));

export default useAuth;
