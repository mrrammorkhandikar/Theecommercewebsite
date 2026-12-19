import PageHeader from "@/components/common/PageHeader";
import { brand } from "@/config/brand";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="About" title={`About ${brand.name}`} description={brand.tagline} />
      <div className="max-w-3xl space-y-4 leading-7 text-muted">
        <p>
          {brand.name} is a temporary project name for an oral healthcare e-commerce platform serving individual customers and business buyers in India.
        </p>
        <p>
          The official company name, logo, and visual identity have not been confirmed. This website uses a text wordmark and centralized brand configuration so a future rebrand does not require rewriting every page.
        </p>
        <p>
          Phase 1 is a frontend demonstration. The catalogue currently uses fictional brands and illustrative prices. No trademark or registration claim is made.
        </p>
      </div>
    </div>
  );
}
