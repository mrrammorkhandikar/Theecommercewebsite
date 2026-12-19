"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import Price from "@/components/common/Price";
import Button from "@/components/common/Button";
import { useCartActions } from "@/hooks/useCartActions";
import { useWishlistStore } from "@/store/wishlistStore";

export default function ProductCard({ product }) {
  const { addProduct } = useCartActions();
  const toggle = useWishlistStore((state) => state.toggle);
  const wished = useWishlistStore((state) => state.ids.includes(product.id));

  return (
    <article className="surface-card flex h-full flex-col overflow-hidden">
      <Link href={`/product/${product.slug}`} className="relative block aspect-square bg-background">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">{product.brand?.name}</p>
        <Link href={`/product/${product.slug}`} className="font-semibold leading-6">
          {product.name}
        </Link>
        <Price price={product.price} mrp={product.mrp} />
        <p className="text-sm text-muted">{product.inStock ? "In stock" : "Out of stock"}</p>
        <div className="mt-auto flex gap-2">
          <Button
            className="flex-1"
            disabled={!product.inStock}
            onClick={() => addProduct(product, { variant: product.variants?.[0] || null })}
          >
            Add to cart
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
      </div>
    </article>
  );
}
