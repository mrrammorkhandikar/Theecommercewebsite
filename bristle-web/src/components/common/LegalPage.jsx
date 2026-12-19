import PageHeader from "@/components/common/PageHeader";
import DemoBanner from "@/components/common/DemoBanner";

export default function LegalPage({ page }) {
  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Legal" title={page.title} />
      <DemoBanner>Draft placeholder. This page requires legal review before commercial launch.</DemoBanner>
      <div className="mt-6 max-w-3xl space-y-4 leading-7 text-muted">
        {page.sections.map((section) => (
          <p key={section}>{section}</p>
        ))}
      </div>
    </div>
  );
}
