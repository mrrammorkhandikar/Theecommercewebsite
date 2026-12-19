import LegalPage from "@/components/common/LegalPage";
import { getLegalPage } from "@/services/contentService";

export const metadata = { title: "Shipping policy" };

export default async function ShippingPolicyPage() {
  const page = await getLegalPage("shipping-policy");
  return <LegalPage page={page} />;
}
