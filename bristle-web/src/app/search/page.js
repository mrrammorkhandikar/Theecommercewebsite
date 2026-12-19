import PageHeader from "@/components/common/PageHeader";
import CatalogBrowser from "@/components/product/CatalogBrowser";
import { getBrands, getCategories, getConcerns, getProducts } from "@/services/catalogService";

export const metadata = {
  title: "Search",
};

export default async function SearchPage({ searchParams }) {
  const params = await searchParams;
  const query = params?.q || "";
  const [products, brands, categories, concerns] = await Promise.all([
    getProducts(),
    getBrands(),
    getCategories(),
    getConcerns(),
  ]);

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="Search"
        title={query ? `Results for “${query}”` : "Search products"}
        description="Search uses the demonstration catalogue only."
      />
      <CatalogBrowser
        products={products}
        brands={brands}
        categories={categories}
        concerns={concerns}
        initialQuery={query}
      />
    </div>
  );
}
