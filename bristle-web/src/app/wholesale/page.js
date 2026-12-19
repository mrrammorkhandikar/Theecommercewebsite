import Image from "next/image";
import Button from "@/components/common/Button";
import PageHeader from "@/components/common/PageHeader";
import { businessTypes, wholesaleHighlights } from "@/data/wholesale";
import { getWholesaleProducts } from "@/services/catalogService";
import { formatCurrency } from "@/utils/currency";

export const metadata = { title: "Wholesale" };

export default async function WholesalePage() {
  const products = await getWholesaleProducts();
  const preview = products.slice(0, 4);

  return (
    <div className="container-page py-10">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <PageHeader
          eyebrow="B2B"
          title="Wholesale oral care supply"
          description="A demonstration catalogue for clinics, dentists, pharmacies, retailers, distributors, and healthcare businesses. Enquiries are simulated and GSTIN values are not verified."
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-lg)]">
          <Image src="/images/hero/wholesale-hero.svg" alt="Placeholder wholesale image" fill className="object-cover" />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/wholesale/catalog">View catalogue preview</Button>
        <Button href="/wholesale/register" variant="outline">
          Register a business
        </Button>
        <Button href="/wholesale/quote" variant="outline">
          Request a quotation
        </Button>
      </div>
      <section className="mt-12">
        <h2 className="text-3xl">Business customer types</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {businessTypes.map((type) => (
            <div key={type.id} className="surface-card p-5">
              {type.label}
            </div>
          ))}
        </div>
      </section>
      <section className="mt-12">
        <h2 className="text-3xl">How wholesale works in this demo</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
          {wholesaleHighlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="mt-12">
        <h2 className="text-3xl">Catalogue preview</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {preview.map((product) => (
            <div key={product.id} className="surface-card p-5">
              <h3 className="text-xl">{product.name}</h3>
              <p className="mt-2 text-sm text-muted">MOQ {product.minOrderQuantity}</p>
              <p className="mt-2 text-sm">
                Demo tier from {formatCurrency(product.wholesaleTiers[2].unitPrice)} at {product.wholesaleTiers[2].minQty}+ units
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
