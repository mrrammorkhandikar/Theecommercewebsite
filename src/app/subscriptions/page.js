import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { getSubscriptionPlans } from "@/services/catalogService";
import { formatCurrency } from "@/utils/currency";

export const metadata = { title: "Subscriptions" };

export default async function SubscriptionsPage() {
  const plans = await getSubscriptionPlans();

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="Quarterly subscriptions"
        title="Oral care subscription plans"
        description="Each plan can be purchased once as a three-month kit or as a subscription delivered every three months. Prices are per delivery, not a monthly charge."
      />
      <div className="mb-8 grid gap-4 md:grid-cols-3">
        {["Choose a kit", "Review included products", "Select one-time or subscribe"].map((step, index) => (
          <div key={step} className="rounded-[var(--radius-md)] border border-border bg-surface p-5">
            <p className="text-sm text-muted">Step {index + 1}</p>
            <h2 className="mt-2 text-xl">{step}</h2>
          </div>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map((plan) => (
          <Link key={plan.id} href={`/subscriptions/${plan.slug}`} className="surface-card p-5">
            <p className="text-sm text-muted">{plan.audience}</p>
            <h2 className="mt-2 text-2xl">{plan.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{plan.description}</p>
            <p className="mt-4 font-semibold">Subscription {formatCurrency(plan.subscriptionPrice)} every 3 months</p>
            <p className="text-sm text-muted">One-time kit {formatCurrency(plan.oneTimePrice)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
