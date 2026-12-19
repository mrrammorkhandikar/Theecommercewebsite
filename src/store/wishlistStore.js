import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (productId) => {
        const ids = get().ids.includes(productId)
          ? get().ids.filter((id) => id !== productId)
          : [...get().ids, productId];
        set({ ids });
      },
      remove: (productId) => set({ ids: get().ids.filter((id) => id !== productId) }),
      has: (productId) => get().ids.includes(productId),
    }),
    {
      name: "bristle-wishlist-v1",
      skipHydration: true,
    }
  )
);
