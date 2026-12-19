import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: "bristle-demo-session-v1",
      skipHydration: true,
      partialize: (state) => ({ user: state.user }),
    }
  )
);
