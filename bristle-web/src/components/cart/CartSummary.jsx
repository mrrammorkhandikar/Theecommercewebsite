import { formatCurrency } from "@/utils/currency";
import { commerce } from "@/config/commerce";

export default function CartSummary({ summary }) {
  return (
    <aside className="surface-card space-y-3 p-5">
      <h2 className="text-2xl">Order summary</h2>
      <div className="flex justify-between text-sm">
        <span>One-time purchase subtotal</span>
        <span>{formatCurrency(summary.oneTimeSubtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span>Subscription amount due for first delivery</span>
        <span>{formatCurrency(summary.subscriptionFirstDelivery)}</span>
      </div>
      {summary.hasSubscription ? (
        <div className="flex justify-between text-sm">
          <span>Future recurring subscription amount</span>
          <span>
            {formatCurrency(summary.futureRecurringAmount)} {commerce.subscriptionIntervalLabel.toLowerCase()}
          </span>
        </div>
      ) : null}
      <div className="flex justify-between text-sm">
        <span>Discount versus MRP</span>
        <span>{formatCurrency(summary.discountTotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span>Estimated shipping</span>
        <span>{summary.shipping === 0 ? "Free" : formatCurrency(summary.shipping)}</span>
      </div>
      <div className="flex justify-between border-t border-border pt-3 font-semibold">
        <span>Total payable now</span>
        <span>{formatCurrency(summary.payableNow)}</span>
      </div>
      {summary.hasSubscription ? (
        <p className="text-xs leading-5 text-muted">
          Future subscription deliveries are billed separately every three months in a live system. This demo does not charge recurring amounts.
        </p>
      ) : null}
    </aside>
  );
}
