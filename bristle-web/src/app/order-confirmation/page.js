"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useSyncExternalStore } from "react";
import Button from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import CartSummary from "@/components/cart/CartSummary";

function subscribe() {
  return () => {};
}

function getOrderSnapshot() {
  return sessionStorage.getItem("bristle-last-order");
}

function getServerOrderSnapshot() {
  return null;
}

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const stored = useSyncExternalStore(subscribe, getOrderSnapshot, getServerOrderSnapshot);
  const order = stored ? JSON.parse(stored) : null;
  const orderId = searchParams.get("order") || order?.orderId;

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="Demo confirmation"
        title="Simulated order placed"
        description="No payment was collected and no shipment will be created."
      />
      <p className="mb-6">Reference: {orderId || "Unavailable"}</p>
      {order?.payload?.summary ? <CartSummary summary={order.payload.summary} /> : null}
      <div className="mt-6">
        <Button href="/shop">Continue browsing</Button>
      </div>
    </div>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="container-page py-10">Loading confirmation…</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
