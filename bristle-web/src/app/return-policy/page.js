import LegalPage from "@/components/common/LegalPage";
import { getLegalPage } from "@/services/contentService";

export const metadata = { title: "Return policy" };

export default async function ReturnPolicyPage() {
  const page = await getLegalPage("return-policy");
  return <LegalPage page={page} />;
}
