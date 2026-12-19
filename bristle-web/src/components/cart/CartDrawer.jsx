"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import Button from "@/components/common/Button";
import QuantitySelector from "@/components/common/QuantitySelector";
import { formatCurrency } from "@/utils/currency";
import { summariseCart } from "@/utils/pricing";
import { useCartStore } from "@/store/cartStore";
import { useUiStore } from "@/store/uiStore";

export default function CartDrawer() {
  const open = useUiStore((state) => state.cartOpen);
  const closeCart = useUiStore((state) => state.closeCart);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const summary = summariseCart(items);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button type="button" className="absolute inset-0 bg-black/40" aria-label="Close cart" onClick={closeCart} />
      <aside
        className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-surface shadow-md"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 id="cart-drawer-title" className="text-xl">
            Your cart
          </h2>
          <button type="button" className="min-h-11 min-w-11" aria-label="Close cart drawer" onClick={closeCart}>
            <X />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!items.length ? (
            <p className="text-muted">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 border-b border-border pb-4">
                  <div className="relative h-20 w-20 overflow-hidden rounded-[var(--radius-sm)] bg-background">
                    <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs uppercase tracking-wide text-muted">
                      {item.purchaseType === "subscription" ? "Quarterly subscription" : "One-time purchase"}
                    </p>
                    <p className="mt-1 text-sm">{formatCurrency(item.unitPrice)}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <QuantitySelector value={item.quantity} onChange={(value) => updateQuantity(item.id, value)} />
                      <button type="button" className="text-sm text-danger" onClick={() => removeItem(item.id)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t border-border px-5 py-4">
          <div className="mb-4 flex justify-between font-semibold">
            <span>Payable now</span>
            <span>{formatCurrency(summary.payableNow)}</span>
          </div>
          <div className="flex gap-2">
            <Button href="/cart" variant="outline" className="flex-1" onClick={closeCart}>
              View cart
            </Button>
            <Button href="/checkout" className="flex-1" onClick={closeCart}>
              Checkout
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
