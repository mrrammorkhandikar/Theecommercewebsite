"use client";

import EmptyState from "@/components/common/EmptyState";
import PageHeader from "@/components/common/PageHeader";
import AccountNav from "@/components/account/AccountNav";
import RequireDemoAuth from "@/components/account/RequireDemoAuth";
import { formatCurrency } from "@/utils/currency";
import { useAccountStore } from "@/store/accountStore";

export default function AccountOrdersPage() {
  const orders = useAccountStore((state) => state.orders);

  return (
    <RequireDemoAuth>
      <div className="container-page py-10">
        <PageHeader eyebrow="Account" title="Orders" description="These are simulated orders from this browser." />
        <AccountNav />
        {!orders.length ? (
          <EmptyState title="No demo orders yet" description="Complete a simulated checkout to see an order here." actionHref="/shop" actionLabel="Shop products" />
        ) : (
          <ul className="space-y-4">
            {orders.map((order) => (
              <li key={order.id} className="surface-card p-5">
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-muted">{new Date(order.placedAt).toLocaleString("en-IN")}</p>
                <p className="mt-2">{formatCurrency(order.summary.payableNow)}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RequireDemoAuth>
  );
}
