import { create } from "zustand";

export const useHydrationStore = create((set) => ({
  hydrated: false,
  markHydrated: () => set({ hydrated: true }),
}));
