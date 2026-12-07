
import api from "./api";

// Admin Login
export const loginAdmin = async (credentials) => {
  const { data } = await api.post("/auth/login", credentials);
  return data;
};

// Refresh Access Token
export const refreshAccessToken = async () => {
  const { data } = await api.post("/auth/refresh");
  return data;
};

// Get Admin Profile
export const getAdminProfile = async () => {
  const { data } = await api.get("/auth/me");
  return data;
};

// Admin Logout
export const logoutAdmin = async () => {
  const { data } = await api.post("/auth/logout");
  return data;
};

// Change Admin Password
export const changeAdminPassword = async (passwordData) => {
  const { data } = await api.patch(
    "/auth/change-password",
    passwordData
  );
  return data;
};
