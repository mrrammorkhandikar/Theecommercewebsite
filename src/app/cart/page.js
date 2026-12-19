"use client";

import Image from "next/image";
import Button from "@/components/common/Button";
import EmptyState from "@/components/common/EmptyState";
import PageHeader from "@/components/common/PageHeader";
import QuantitySelector from "@/components/common/QuantitySelector";
import CartSummary from "@/components/cart/CartSummary";
import { formatCurrency } from "@/utils/currency";
import { summariseCart } from "@/utils/pricing";
import { useHydratedStores } from "@/hooks/useHydratedStores";
import { useCartStore } from "@/store/cartStore";

export default function CartPage() {
  const hydrated = useHydratedStores();
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const summary = summariseCart(items);

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Cart" title="Shopping cart" description="Cart contents are stored in this browser only." />
      {!hydrated ? (
        <p className="text-muted">Loading cart…</p>
      ) : !items.length ? (
        <EmptyState title="Your cart is empty" description="Add products, bundles, or subscription kits to continue." actionHref="/shop" actionLabel="Continue shopping" />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id} className="surface-card flex flex-col gap-4 p-4 sm:flex-row">
                <div className="relative h-24 w-24 overflow-hidden rounded-[var(--radius-sm)] bg-background">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl">{item.name}</h2>
                  <p className="text-sm text-muted">
                    {item.purchaseType === "subscription" ? "Quarterly subscription · every 3 months" : "One-time purchase"}
                    {item.variantName ? ` · ${item.variantName}` : ""}
                  </p>
                  <p className="mt-2">{formatCurrency(item.unitPrice)}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <QuantitySelector value={item.quantity} onChange={(value) => updateQuantity(item.id, value)} />
                    <button type="button" className="text-sm text-danger" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="space-y-4">
            <CartSummary summary={summary} />
            <Button href="/checkout" className="w-full">
              Proceed to checkout
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
