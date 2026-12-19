import { create } from "zustand";
import { persist } from "zustand/middleware";
import { commerce } from "@/config/commerce";

function lineKey(item) {
  return [item.itemType, item.productId || item.bundleId || item.planId, item.variantId || "base", item.purchaseType].join(":");
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const quantity = Math.min(Math.max(Number(item.quantity) || 1, 1), commerce.maxCartQuantity);
        const key = lineKey(item);
        const existing = get().items.find((entry) => lineKey(entry) === key);

        if (existing) {
          set({
            items: get().items.map((entry) =>
              lineKey(entry) === key
                ? { ...entry, quantity: Math.min(entry.quantity + quantity, commerce.maxCartQuantity) }
                : entry
            ),
          });
          return;
        }

        set({
          items: [
            ...get().items,
            {
              ...item,
              id: key,
              quantity,
            },
          ],
        });
      },
      updateQuantity: (id, quantity) => {
        const next = Number(quantity);
        if (next <= 0) {
          set({ items: get().items.filter((item) => item.id !== id) });
          return;
        }
        set({
          items: get().items.map((item) =>
            item.id === id ? { ...item, quantity: Math.min(next, commerce.maxCartQuantity) } : item
          ),
        });
      },
      removeItem: (id) => set({ items: get().items.filter((item) => item.id !== id) }),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: "bristle-cart-v1",
      skipHydration: true,
    }
  )
);
