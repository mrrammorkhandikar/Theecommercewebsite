import { notFound } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import PlanPurchasePanel from "@/components/subscription/PlanPurchasePanel";
import { subscriptionPlans } from "@/data/subscriptions";
import { getProductById, getSubscriptionBySlug } from "@/services/catalogService";
import { formatCurrency } from "@/utils/currency";

export function generateStaticParams() {
  return subscriptionPlans.map((plan) => ({ slug: plan.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const plan = await getSubscriptionBySlug(slug);
  return { title: plan?.name || "Subscription" };
}

export default async function SubscriptionDetailPage({ params }) {
  const { slug } = await params;
  const plan = await getSubscriptionBySlug(slug);
  if (!plan) notFound();

  const items = await Promise.all(
    plan.items.map(async (entry) => ({
      ...entry,
      product: await getProductById(entry.productId),
    }))
  );

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow={plan.audience} title={plan.name} description={plan.description} />
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h2 className="text-2xl">Included products</h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li key={item.productId} className="surface-card flex justify-between p-4">
                <span>{item.product?.name}</span>
                <span>Qty {item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 surface-card p-5">
            <h2 className="text-2xl">Three-month delivery cycle</h2>
            <ol className="mt-4 grid gap-3 md:grid-cols-3">
              <li className="rounded-[var(--radius-sm)] bg-background p-4">Month 0: first kit is prepared</li>
              <li className="rounded-[var(--radius-sm)] bg-background p-4">Month 3: next subscription delivery</li>
              <li className="rounded-[var(--radius-sm)] bg-background p-4">Month 6: following delivery</li>
            </ol>
            <p className="mt-4 text-sm text-muted">
              One-time purchase price {formatCurrency(plan.oneTimePrice)}. Subscription price {formatCurrency(plan.subscriptionPrice)} per delivery.
              Savings {formatCurrency(plan.oneTimePrice - plan.subscriptionPrice)} per kit versus one-time. Management, pause, and cancellation are previewed in the account area.
            </p>
          </div>
        </div>
        <PlanPurchasePanel plan={plan} />
      </div>
    </div>
  );
}
