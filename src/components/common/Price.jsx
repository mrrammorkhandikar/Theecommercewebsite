import { formatCurrency, formatDiscount } from "@/utils/currency";

export default function Price({ price, mrp, size = "md" }) {
  const discount = formatDiscount(mrp, price);
  const priceClass = size === "lg" ? "text-2xl" : "text-base";

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className={`font-semibold text-text ${priceClass}`}>{formatCurrency(price)}</span>
      {mrp > price ? (
        <>
          <span className="text-sm text-muted line-through">{formatCurrency(mrp)}</span>
          <span className="text-sm font-semibold text-success">{discount}% off</span>
        </>
      ) : null}
    </div>
  );
}
