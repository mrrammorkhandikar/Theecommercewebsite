import { commerce } from "@/config/commerce";
import { formatDiscount } from "@/utils/currency";

export function getSellingPrice(item, variant) {
  if (variant?.price != null) return variant.price;
  return item.price;
}

export function getMrp(item, variant) {
  if (variant?.mrp != null) return variant.mrp;
  return item.mrp;
}

export function getLinePricing({ unitPrice, mrp, quantity }) {
  const qty = Number(quantity) || 0;
  const price = Number(unitPrice) || 0;
  const compareAt = Number(mrp) || price;
  return {
    unitPrice: price,
    mrp: compareAt,
    quantity: qty,
    lineTotal: price * qty,
    lineMrp: compareAt * qty,
    discountAmount: Math.max(compareAt - price, 0) * qty,
    discountPercent: formatDiscount(compareAt, price),
  };
}

export function getShippingEstimate(subtotal, method = "standard") {
  if (subtotal <= 0) return 0;
  if (subtotal >= commerce.freeShippingThreshold) return 0;
  return method === "express" ? commerce.expressShippingFee : commerce.standardShippingFee;
}

export function summariseCart(items, shippingMethod = "standard") {
  const oneTimeItems = items.filter((item) => item.purchaseType !== "subscription");
  const subscriptionItems = items.filter((item) => item.purchaseType === "subscription");

  const oneTimeSubtotal = oneTimeItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const subscriptionFirstDelivery = subscriptionItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const mrpTotal = items.reduce((sum, item) => sum + (item.mrp || item.unitPrice) * item.quantity, 0);
  const sellingTotal = oneTimeSubtotal + subscriptionFirstDelivery;
  const shipping = getShippingEstimate(sellingTotal, shippingMethod);

  return {
    oneTimeSubtotal,
    subscriptionFirstDelivery,
    futureRecurringAmount: subscriptionFirstDelivery,
    discountTotal: Math.max(mrpTotal - sellingTotal, 0),
    shipping,
    payableNow: sellingTotal + shipping,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    hasSubscription: subscriptionItems.length > 0,
  };
}

export function getWholesaleUnitPrice(product, quantity) {
  const tiers = [...(product.wholesaleTiers || [])].sort((a, b) => b.minQty - a.minQty);
  const match = tiers.find((tier) => quantity >= tier.minQty);
  return match ? match.unitPrice : null;
}
