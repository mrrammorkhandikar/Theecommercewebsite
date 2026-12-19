"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useHydratedStores } from "@/hooks/useHydratedStores";
import { useAuthStore } from "@/store/authStore";

export default function RequireDemoAuth({ children }) {
  const hydrated = useHydratedStores();
  const user = useAuthStore((state) => state.user);
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !user) router.replace("/login");
  }, [hydrated, user, router]);

  if (!hydrated) {
    return <p className="container-page py-10 text-muted">Loading demo account…</p>;
  }

  if (!user) {
    return <p className="container-page py-10 text-muted">Redirecting to demo login…</p>;
  }

  return children;
}
