import PageHeader from "@/components/common/PageHeader";
import CatalogBrowser from "@/components/product/CatalogBrowser";
import { getBrands, getCategories, getConcerns, getProducts } from "@/services/catalogService";

export const metadata = {
  title: "Shop",
  description: "Browse the demonstration oral care catalogue.",
};

export default async function ShopPage() {
  const [products, brands, categories, concerns] = await Promise.all([
    getProducts(),
    getBrands(),
    getCategories(),
    getConcerns(),
  ]);

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="Shop"
        title="All products"
        description="Filter by category, brand, price, concern, and availability. All catalogue data is fictional demonstration data."
      />
      <CatalogBrowser products={products} brands={brands} categories={categories} concerns={concerns} />
    </div>
  );
}
