"use client";

import { useState } from "react";
import Button from "@/components/common/Button";
import { formatCurrency } from "@/utils/currency";
import { getWholesaleUnitPrice } from "@/utils/pricing";

export default function WholesaleCatalog({ products }) {
  const [quantities, setQuantities] = useState({});

  return (
    <div className="space-y-4">
      {products.map((product) => {
        const quantity = quantities[product.id] || product.minOrderQuantity;
        const unitPrice = getWholesaleUnitPrice(product, quantity);
        return (
          <article key={product.id} className="surface-card grid gap-4 p-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2 className="text-xl">{product.name}</h2>
              <p className="mt-1 text-sm text-muted">
                {product.brand?.name} · MOQ {product.minOrderQuantity}
              </p>
              <ul className="mt-3 text-sm text-muted">
                {product.wholesaleTiers.map((tier) => (
                  <li key={tier.minQty}>
                    {tier.minQty}+ units: {formatCurrency(tier.unitPrice)} each
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold">
                Bulk quantity
                <input
                  type="number"
                  min={product.minOrderQuantity}
                  className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-border px-3"
                  value={quantity}
                  onChange={(event) =>
                    setQuantities({ ...quantities, [product.id]: Number(event.target.value) || product.minOrderQuantity })
                  }
                />
              </label>
              <p className="text-sm">
                Demo unit price: {unitPrice ? formatCurrency(unitPrice) : "Increase quantity to MOQ"}
              </p>
              <Button href={`/wholesale/quote?product=${product.slug}&qty=${quantity}`} variant="outline">
                Add to quotation
              </Button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
