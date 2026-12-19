import LegalPage from "@/components/common/LegalPage";
import { getLegalPage } from "@/services/contentService";

export const metadata = { title: "Subscription policy" };

export default async function SubscriptionPolicyPage() {
  const page = await getLegalPage("subscription-policy");
  return <LegalPage page={page} />;
}
