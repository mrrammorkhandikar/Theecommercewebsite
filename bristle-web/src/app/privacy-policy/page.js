import LegalPage from "@/components/common/LegalPage";
import { getLegalPage } from "@/services/contentService";

export const metadata = { title: "Privacy policy" };

export default async function PrivacyPolicyPage() {
  const page = await getLegalPage("privacy-policy");
  return <LegalPage page={page} />;
}
