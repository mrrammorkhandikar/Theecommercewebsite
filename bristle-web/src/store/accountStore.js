import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAccountStore = create(
  persist(
    (set, get) => ({
      orders: [],
      addresses: [],
      subscriptions: [],
      addOrder: (order) => set({ orders: [order, ...get().orders] }),
      addAddress: (address) =>
        set({
          addresses: [...get().addresses, { ...address, id: `addr-${Date.now()}` }],
        }),
      removeAddress: (id) => set({ addresses: get().addresses.filter((address) => address.id !== id) }),
      setSubscriptions: (subscriptions) => set({ subscriptions }),
      updateSubscription: (id, patch) =>
        set({
          subscriptions: get().subscriptions.map((subscription) =>
            subscription.id === id ? { ...subscription, ...patch } : subscription
          ),
        }),
    }),
    {
      name: "bristle-demo-account-v1",
      skipHydration: true,
    }
  )
);
