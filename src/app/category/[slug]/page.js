import { notFound } from "next/navigation";
import PageHeader from "@/components/common/PageHeader";
import CatalogBrowser from "@/components/product/CatalogBrowser";
import { categories } from "@/data/categories";
import { getBrands, getCategories, getCategoryBySlug, getConcerns, getProducts } from "@/services/catalogService";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return { title: category?.name || "Category" };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [products, brands, allCategories, concerns] = await Promise.all([
    getProducts(),
    getBrands(),
    getCategories(),
    getConcerns(),
  ]);

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Category" title={category.name} description={category.description} />
      <CatalogBrowser
        products={products}
        brands={brands}
        categories={allCategories}
        concerns={concerns}
        lockedCategory={category.id}
      />
    </div>
  );
}
