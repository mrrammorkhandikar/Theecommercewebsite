"use client";

import { useEffect } from "react";
import { useAccountStore } from "@/store/accountStore";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useHydrationStore } from "@/store/hydrationStore";
import { useWishlistStore } from "@/store/wishlistStore";

export function useHydratedStores() {
  const hydrated = useHydrationStore((state) => state.hydrated);
  const markHydrated = useHydrationStore((state) => state.markHydrated);

  useEffect(() => {
    if (useHydrationStore.getState().hydrated) return undefined;

    let cancelled = false;
    Promise.all([
      useCartStore.persist.rehydrate(),
      useWishlistStore.persist.rehydrate(),
      useAuthStore.persist.rehydrate(),
      useAccountStore.persist.rehydrate(),
    ]).finally(() => {
      if (!cancelled) markHydrated();
    });

    return () => {
      cancelled = true;
    };
  }, [markHydrated]);

  return hydrated;
}
