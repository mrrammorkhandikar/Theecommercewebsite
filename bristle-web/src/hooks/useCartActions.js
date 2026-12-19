"use client";

import { useCartStore } from "@/store/cartStore";
import { useUiStore } from "@/store/uiStore";

export function useCartActions() {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUiStore((state) => state.openCart);
  const showToast = useUiStore((state) => state.showToast);

  function addProduct(product, { quantity = 1, variant = null, purchaseType = "one-time", openDrawer = true } = {}) {
    const unitPrice = variant?.price ?? product.price;
    const mrp = variant?.mrp ?? product.mrp;
    addItem({
      itemType: "product",
      productId: product.id,
      slug: product.slug,
      name: product.name,
      brandName: product.brand?.name || "",
      image: product.images[0],
      variantId: variant?.id || null,
      variantName: variant?.name || null,
      unitPrice,
      mrp,
      quantity,
      purchaseType,
      maxStock: variant?.stock ?? product.stock,
    });
    showToast(`${product.name} added to cart`);
    if (openDrawer) openCart();
  }

  function addBundle(bundle, quantity = 1) {
    addItem({
      itemType: "bundle",
      bundleId: bundle.id,
      slug: bundle.slug,
      name: bundle.name,
      image: bundle.image,
      unitPrice: bundle.price,
      mrp: bundle.mrp,
      quantity,
      purchaseType: "one-time",
    });
    showToast(`${bundle.name} added to cart`);
    openCart();
  }

  function addSubscription(plan, { quantity = 1, purchaseType = "subscription" } = {}) {
    const unitPrice = purchaseType === "subscription" ? plan.subscriptionPrice : plan.oneTimePrice;
    addItem({
      itemType: "subscription",
      planId: plan.id,
      slug: plan.slug,
      name: plan.name,
      image: plan.image,
      unitPrice,
      mrp: plan.oneTimePrice,
      quantity,
      purchaseType,
      deliveryEveryMonths: plan.deliveryEveryMonths,
    });
    showToast(
      purchaseType === "subscription"
        ? `${plan.name} subscription added`
        : `${plan.name} one-time kit added`
    );
    openCart();
  }

  return { addProduct, addBundle, addSubscription };
}
