import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchasePanel from "@/components/product/ProductPurchasePanel";
import ProductGrid from "@/components/product/ProductGrid";
import { products } from "@/data/products";
import { getProductBySlug, getRelatedProducts } from "@/services/catalogService";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return { title: product?.name || "Product" };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);

  return (
    <div className="container-page py-10">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: product.category?.name || "Category", href: `/category/${product.category?.slug}` },
          { label: product.name },
        ]}
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <p className="text-sm uppercase tracking-[0.14em] text-muted">{product.brand?.name}</p>
          <h1 className="mt-2 text-4xl">{product.name}</h1>
          <p className="mt-4 leading-7 text-muted">{product.description}</p>
          <div className="mt-6">
            <ProductPurchasePanel product={product} />
          </div>
        </div>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section className="surface-card p-5">
          <h2 className="text-2xl">Specifications</h2>
          <dl className="mt-4 space-y-2 text-sm">
            {Object.entries(product.specifications || {}).map(([key, value]) => (
              <div key={key} className="flex justify-between gap-4 border-b border-border py-2">
                <dt className="text-muted">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <div className="flex justify-between gap-4 py-2">
              <dt className="text-muted">SKU</dt>
              <dd>{product.sku}</dd>
            </div>
          </dl>
        </section>
        <section className="surface-card p-5">
          <h2 className="text-2xl">Details</h2>
          <p className="mt-4 text-sm leading-6"><strong>Ingredients or materials:</strong> {product.ingredients || product.materials || "See pack details in a future catalogue update."}</p>
          <p className="mt-3 text-sm leading-6"><strong>Usage:</strong> {product.usage}</p>
          <p className="mt-3 text-sm leading-6"><strong>Precautions:</strong> {product.precautions}</p>
          <p className="mt-3 text-sm leading-6"><strong>Delivery preview:</strong> Demonstration shipping estimates appear at checkout. No live fulfilment is available.</p>
        </section>
      </div>
      <section className="mt-12">
        <h2 className="mb-6 text-3xl">Related products</h2>
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
