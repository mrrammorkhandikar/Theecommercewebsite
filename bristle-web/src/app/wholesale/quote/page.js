import PageHeader from "@/components/common/PageHeader";
import DemoBanner from "@/components/common/DemoBanner";
import { QuoteRequestForm } from "@/components/wholesale/BusinessForms";
import { getWholesaleProducts } from "@/services/catalogService";

export const metadata = { title: "Request a quotation" };

export default async function WholesaleQuotePage({ searchParams }) {
  const params = await searchParams;
  const products = await getWholesaleProducts();

  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="B2B"
        title="Request a quotation"
        description="Wholesale quotation requests stay separate from consumer checkout."
      />
      <DemoBanner>Quotation submission is simulated. No sales team is notified in Phase 1.</DemoBanner>
      <div className="mt-6 max-w-2xl">
        <QuoteRequestForm products={products} initialProduct={params?.product || ""} initialQty={params?.qty || ""} />
      </div>
    </div>
  );
}
