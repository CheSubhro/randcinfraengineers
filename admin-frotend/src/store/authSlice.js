
import {
    loginAdmin,
    refreshAccessToken,
    getAdminProfile,
    logoutAdmin,
    changeAdminPassword,
} from "@/services/authService";

import useAuth from "@/hooks/useAuth";

// Admin Login
export const login = async (credentials) => {
    const response = await loginAdmin(credentials);

    const { admin, accessToken } = response.data;

    useAuth.getState().setAuth(admin, accessToken);

    return response;
};

// Refresh Session
export const refreshSession = async () => {
    const response = await refreshAccessToken();

    const { accessToken } = response.data;

    useAuth.getState().setToken(accessToken);

    return response;
};

// Get Admin Profile
export const fetchAdminProfile = async () => {
    const response = await getAdminProfile();

    const { admin } = response.data;

    useAuth.getState().setUser(admin);

    return response;
};

// Change Admin Password
export const updateAdminPassword = async (passwordData) => {
    const response = await changeAdminPassword(passwordData);

    useAuth.getState().logout();

    return response;
};

// Admin Logout
export const logout = async () => {
    try {
        return await logoutAdmin();
    } finally {
        useAuth.getState().logout();
    }
};
