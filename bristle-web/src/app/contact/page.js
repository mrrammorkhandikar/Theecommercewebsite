import PageHeader from "@/components/common/PageHeader";
import DemoContactForm from "@/components/common/DemoContactForm";
import { brand } from "@/config/brand";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-2">
      <div>
        <PageHeader eyebrow="Support" title="Contact" description={brand.business.supportNote} />
        <p>{brand.contact.email}</p>
        <p className="mt-2">{brand.contact.phone}</p>
        <p className="mt-2 text-muted">{brand.contact.supportHours}</p>
        <address className="mt-4 not-italic text-muted">
          {brand.contact.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </div>
      <DemoContactForm />
    </div>
  );
}
