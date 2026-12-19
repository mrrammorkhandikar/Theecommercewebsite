import LegalPage from "@/components/common/LegalPage";
import { getLegalPage } from "@/services/contentService";

export const metadata = { title: "Terms and conditions" };

export default async function TermsPage() {
  const page = await getLegalPage("terms-and-conditions");
  return <LegalPage page={page} />;
}
