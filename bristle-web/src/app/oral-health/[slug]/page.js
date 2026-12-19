import { notFound } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import CatalogBrowser from "@/components/product/CatalogBrowser";
import { concerns } from "@/data/concerns";
import { getBrands, getCategories, getConcernBySlug, getConcerns, getProducts } from "@/services/catalogService";

export function generateStaticParams() {
  return concerns.map((concern) => ({ slug: concern.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const concern = await getConcernBySlug(slug);
  return { title: concern?.name || "Oral health" };
}

export default async function ConcernPage({ params }) {
  const { slug } = await params;
  const concern = await getConcernBySlug(slug);
  if (!concern) notFound();
  const [products, brands, categories, allConcerns] = await Promise.all([
    getProducts(),
    getBrands(),
    getCategories(),
    getConcerns(),
  ]);

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Oral health concern" title={concern.name} description={concern.guidance} />
      <CatalogBrowser
        products={products}
        brands={brands}
        categories={categories}
        concerns={allConcerns}
        lockedConcern={concern.id}
      />
    </div>
  );
}
