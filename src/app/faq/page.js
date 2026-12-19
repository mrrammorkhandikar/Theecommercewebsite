import PageHeader from "@/components/common/PageHeader";
import { getFaqs } from "@/services/contentService";

export const metadata = { title: "FAQ" };

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <div className="container-page py-10">
      <PageHeader eyebrow="Support" title="Frequently asked questions" />
      <div className="space-y-4">
        {faqs.map((item) => (
          <details key={item.question} className="surface-card p-5">
            <summary className="cursor-pointer font-semibold">{item.question}</summary>
            <p className="mt-3 text-sm leading-6 text-muted">{item.answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
