import Link from "next/link";
import Wordmark from "@/components/common/Wordmark";
import { brand } from "@/config/brand";
import { footerNav } from "@/config/navigation";

function FooterColumn({ title, links }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em]">{title}</h2>
      <ul className="space-y-2 text-sm text-muted">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="container-page grid gap-8 py-12 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <Wordmark />
          <p className="mt-3 text-sm leading-6 text-muted">{brand.tagline}</p>
          <p className="mt-3 text-sm text-muted">{brand.business.supportNote}</p>
        </div>
        <FooterColumn title="Shop" links={footerNav.shop} />
        <FooterColumn title="Business" links={footerNav.business} />
        <FooterColumn title="Support" links={footerNav.support} />
        <FooterColumn title="Legal" links={footerNav.legal} />
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-4 text-xs text-muted md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}. Temporary project name. Demonstration storefront.
          </p>
          <p>Prices and catalogue data are fictional and for interface testing only.</p>
        </div>
      </div>
    </footer>
  );
}
