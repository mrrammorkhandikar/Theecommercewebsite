import { notFound } from "next/navigation";
import AddBundleButton from "@/components/cart/AddBundleButton";
import PageHeader from "@/components/common/PageHeader";
import Price from "@/components/common/Price";
import { bundles } from "@/data/bundles";
import { getBundleBySlug, getProductById } from "@/services/catalogService";

export function generateStaticParams() {
  return bundles.map((bundle) => ({ slug: bundle.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const bundle = await getBundleBySlug(slug);
  return { title: bundle?.name || "Bundle" };
}

export default async function BundleDetailPage({ params }) {
  const { slug } = await params;
  const bundle = await getBundleBySlug(slug);
  if (!bundle) notFound();

  const items = await Promise.all(
    bundle.productIds.map(async (entry) => ({
      ...entry,
      product: await getProductById(entry.productId),
    }))
  );

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="One-time bundle" title={bundle.name} description={bundle.description} />
      <Price price={bundle.price} mrp={bundle.mrp} size="lg" />
      <ul className="mt-8 space-y-3">
        {items.map((item) => (
          <li key={item.productId} className="surface-card flex justify-between p-4">
            <span>{item.product?.name}</span>
            <span>Qty {item.quantity}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <AddBundleButton bundle={bundle} />
      </div>
    </div>
  );
}
