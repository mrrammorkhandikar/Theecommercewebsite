import PageHeader from "@/components/common/PageHeader";
import WholesaleCatalog from "@/components/wholesale/WholesaleCatalog";
import { getWholesaleProducts } from "@/services/catalogService";

export const metadata = { title: "Wholesale catalogue" };

export default async function WholesaleCatalogPage() {
  const products = await getWholesaleProducts();

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="B2B catalogue"
        title="Wholesale catalogue preview"
        description="Demonstration wholesale prices and minimum order quantities. This preview does not place a consumer cart order."
      />
      <WholesaleCatalog products={products} />
    </div>
  );
}
