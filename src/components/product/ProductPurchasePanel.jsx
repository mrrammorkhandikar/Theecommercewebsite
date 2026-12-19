"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import Button from "@/components/common/Button";
import Price from "@/components/common/Price";
import QuantitySelector from "@/components/common/QuantitySelector";
import { useCartActions } from "@/hooks/useCartActions";
import { useWishlistStore } from "@/store/wishlistStore";
import { subscriptionPlans } from "@/data/subscriptions";

export default function ProductPurchasePanel({ product }) {
  const router = useRouter();
  const { addProduct } = useCartActions();
  const toggle = useWishlistStore((state) => state.toggle);
  const wished = useWishlistStore((state) => state.ids.includes(product.id));
  const [variantId, setVariantId] = useState(product.variants?.[0]?.id || "");
  const [quantity, setQuantity] = useState(1);
  const variant = useMemo(
    () => product.variants?.find((item) => item.id === variantId) || null,
    [product.variants, variantId]
  );
  const price = variant?.price ?? product.price;
  const mrp = variant?.mrp ?? product.mrp;
  const stock = variant?.stock ?? product.stock;
  const relatedPlan = subscriptionPlans.find((plan) => plan.items.some((item) => item.productId === product.id));

  return (
    <div className="space-y-5">
      <Price price={price} mrp={mrp} size="lg" />
      <p className="text-sm text-muted">{stock > 0 ? `${stock} units available in this demo catalogue` : "Currently out of stock"}</p>
      {product.variants?.length ? (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Variant</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`min-h-11 rounded-[var(--radius-sm)] border px-3 ${variantId === item.id ? "border-primary bg-secondary/50" : "border-border"}`}
                onClick={() => setVariantId(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}
      <QuantitySelector value={quantity} onChange={setQuantity} max={Math.max(stock, 1)} />
      <div className="flex flex-wrap gap-2">
        <Button disabled={stock < 1} onClick={() => addProduct(product, { quantity, variant })}>
          Add to cart
        </Button>
        <Button
          variant="outline"
          disabled={stock < 1}
          onClick={() => {
            addProduct(product, { quantity, variant, openDrawer: false });
            router.push("/checkout");
          }}
        >
          Buy now
        </Button>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[var(--radius-sm)] border border-border"
          aria-pressed={wished}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggle(product.id)}
        >
          <Heart size={18} fill={wished ? "currentColor" : "none"} />
        </button>
      </div>
      {product.subscriptionEligible && relatedPlan ? (
        <div className="rounded-[var(--radius-md)] border border-border bg-background p-4">
          <p className="font-semibold">Also available in a quarterly kit</p>
          <p className="mt-2 text-sm text-muted">
            This product appears in the {relatedPlan.name}. You can buy the kit once or subscribe for delivery every three months.
          </p>
          <div className="mt-3">
            <Button href={`/subscriptions/${relatedPlan.slug}`} variant="secondary">
              View subscription kit
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
