import PageHeader from "@/components/common/PageHeader";
import DemoBanner from "@/components/common/DemoBanner";
import { BusinessRegisterForm } from "@/components/wholesale/BusinessForms";

export const metadata = { title: "Business registration" };

export default function WholesaleRegisterPage() {
  return (
    <div className="container-page py-10">
      <PageHeader
        eyebrow="B2B"
        title="Business registration"
        description="Submit a demonstration registration. Verification is simulated and no GSTIN is validated with a government service."
      />
      <DemoBanner>This form does not create a live wholesale account.</DemoBanner>
      <div className="mt-6 max-w-2xl">
        <BusinessRegisterForm />
      </div>
    </div>
  );
}
