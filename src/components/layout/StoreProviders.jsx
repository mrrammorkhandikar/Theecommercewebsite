"use client";

import { useEffect } from "react";
import CartDrawer from "@/components/cart/CartDrawer";
import { useHydratedStores } from "@/hooks/useHydratedStores";
import { useUiStore } from "@/store/uiStore";

function Toast() {
  const toast = useUiStore((state) => state.toast);
  const clearToast = useUiStore((state) => state.clearToast);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(clearToast, 2400);
    return () => clearTimeout(timer);
  }, [toast, clearToast]);

  if (!toast) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-[var(--radius-sm)] bg-primary px-4 py-3 text-sm text-white shadow-md" role="status">
      {toast}
    </div>
  );
}

export default function StoreProviders({ children }) {
  useHydratedStores();

  return (
    <>
      {children}
      <CartDrawer />
      <Toast />
    </>
  );
}
