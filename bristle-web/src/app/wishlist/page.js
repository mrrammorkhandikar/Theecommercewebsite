"use client";

import { useEffect, useState } from "react";
import EmptyState from "@/components/common/EmptyState";
import PageHeader from "@/components/common/PageHeader";
import ProductGrid from "@/components/product/ProductGrid";
import { useHydratedStores } from "@/hooks/useHydratedStores";
import { getProducts } from "@/services/catalogService";
import { useWishlistStore } from "@/store/wishlistStore";

export default function WishlistPage() {
  const hydrated = useHydratedStores();
  const ids = useWishlistStore((state) => state.ids);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const saved = products.filter((product) => ids.includes(product.id));

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Saved" title="Wishlist" description="Saved products stay in this browser." />
      {!hydrated ? (
        <p className="text-muted">Loading saved products…</p>
      ) : !saved.length ? (
        <EmptyState title="No saved products" description="Use the heart icon on a product to save it here." actionHref="/shop" actionLabel="Browse products" />
      ) : (
        <ProductGrid products={saved} />
      )}
    </div>
  );
}
