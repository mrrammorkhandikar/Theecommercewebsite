"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import QuantitySelector from "@/components/common/QuantitySelector";
import { commerce } from "@/config/commerce";
import { formatCurrency } from "@/utils/currency";
import { useCartActions } from "@/hooks/useCartActions";

export default function PlanPurchasePanel({ plan }) {
  const { addSubscription } = useCartActions();
  const [mode, setMode] = useState("subscription");
  const [quantity, setQuantity] = useState(1);
  const price = mode === "subscription" ? plan.subscriptionPrice : plan.oneTimePrice;
  const savings = plan.oneTimePrice - plan.subscriptionPrice;

  return (
    <div className="surface-card space-y-5 p-5">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold">Purchase option</legend>
        <div className="grid gap-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-border p-3">
            <input type="radio" name="purchase-mode" checked={mode === "one-time"} onChange={() => setMode("one-time")} />
            <span>
              <span className="block font-semibold">One-time three-month kit</span>
              <span className="text-sm text-muted">Pay {formatCurrency(plan.oneTimePrice)} once for a single delivery.</span>
            </span>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-[var(--radius-sm)] border border-border p-3">
            <input type="radio" name="purchase-mode" checked={mode === "subscription"} onChange={() => setMode("subscription")} />
            <span>
              <span className="block font-semibold">Quarterly subscription</span>
              <span className="text-sm text-muted">
                {formatCurrency(plan.subscriptionPrice)} per delivery, every {plan.deliveryEveryMonths} months. Save {formatCurrency(savings)} versus the one-time kit.
              </span>
            </span>
          </label>
        </div>
      </fieldset>
      <p className="text-2xl font-semibold">{formatCurrency(price)}</p>
      <p className="text-sm text-muted">
        {mode === "subscription"
          ? `Amount due for each delivery: ${formatCurrency(plan.subscriptionPrice)}. Delivery frequency: ${commerce.subscriptionIntervalLabel}. This is not a monthly charge.`
          : "One-time purchase. No future deliveries are scheduled."}
      </p>
      <QuantitySelector value={quantity} onChange={setQuantity} />
      <Button onClick={() => addSubscription(plan, { quantity, purchaseType: mode })}>
        {mode === "subscription" ? "Add subscription to cart" : "Add one-time kit to cart"}
      </Button>
    </div>
  );
}
