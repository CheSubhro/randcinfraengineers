
import { create } from "zustand";

const useAuth = create((set) => ({
	user: null,
	token: null,
	isAuthenticated: false,

	// Store authentication session in memory
	setAuth: (user, token) => {
		set({
		user,
		token,
		isAuthenticated: Boolean(token),
		});
	},

	// Update access token
	setToken: (token) => {
		set({
		token,
		isAuthenticated: Boolean(token),
		});
	},

	// Update admin information
	setUser: (user) => {
		set({ user });
	},

	// Clear authentication session
	logout: () => {
		set({
		user: null,
		token: null,
		isAuthenticated: false,
		});
	},
}));

export default useAuth;
