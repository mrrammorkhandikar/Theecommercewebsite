import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";
import { getBundles } from "@/services/catalogService";
import { formatCurrency } from "@/utils/currency";

export const metadata = { title: "Bundles" };

export default async function BundlesPage() {
  const bundles = await getBundles();

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="One-time bundles"
        title="Oral care bundles"
        description="These bundles are single purchases. They do not create a recurring subscription."
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {bundles.map((bundle) => (
          <Link key={bundle.id} href={`/bundles/${bundle.slug}`} className="surface-card p-5">
            <h2 className="text-2xl">{bundle.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">{bundle.description}</p>
            <p className="mt-4 font-semibold">{formatCurrency(bundle.price)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
