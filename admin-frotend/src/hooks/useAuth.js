

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuth = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Store user session after successful login
      setAuth: (user, token) => {
        set({
          user,
          token,
          isAuthenticated: Boolean(token),
        });
      },

      // Update user information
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
    }),
    {
      name: "admin-auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuth;
