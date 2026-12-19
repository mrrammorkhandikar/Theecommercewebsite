"use client";

import Button from "@/components/common/Button";
import EmptyState from "@/components/common/EmptyState";
import PageHeader from "@/components/common/PageHeader";
import AccountNav from "@/components/account/AccountNav";
import RequireDemoAuth from "@/components/account/RequireDemoAuth";
import { formatCurrency } from "@/utils/currency";
import { useAccountStore } from "@/store/accountStore";

export default function AccountSubscriptionsPage() {
  const subscriptions = useAccountStore((state) => state.subscriptions);
  const updateSubscription = useAccountStore((state) => state.updateSubscription);

  return (
    <RequireDemoAuth>
      <div className="container-page py-10">
        <PageHeader
          eyebrow="Account"
          title="Subscriptions"
          description="Pause, resume, and cancellation are interface previews. No recurring billing is processed."
        />
        <AccountNav />
        {!subscriptions.length ? (
          <EmptyState title="No demo subscriptions" description="Add a quarterly subscription during the simulated checkout." actionHref="/subscriptions" actionLabel="View plans" />
        ) : (
          <ul className="space-y-4">
            {subscriptions.map((subscription) => (
              <li key={subscription.id} className="surface-card p-5">
                <h2 className="text-xl">{subscription.name}</h2>
                <p className="mt-2 text-sm text-muted">
                  {formatCurrency(subscription.amount)} · {subscription.frequency} · Status: {subscription.status}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button variant="outline" onClick={() => updateSubscription(subscription.id, { status: "paused" })}>
                    Pause preview
                  </Button>
                  <Button variant="outline" onClick={() => updateSubscription(subscription.id, { status: "active" })}>
                    Resume preview
                  </Button>
                  <Button variant="outline" onClick={() => updateSubscription(subscription.id, { status: "cancelled" })}>
                    Cancel preview
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </RequireDemoAuth>
  );
}
