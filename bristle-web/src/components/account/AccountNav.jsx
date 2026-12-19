import Link from "next/link";

const links = [
  { href: "/account", label: "Overview" },
  { href: "/account/orders", label: "Orders" },
  { href: "/account/subscriptions", label: "Subscriptions" },
  { href: "/account/addresses", label: "Addresses" },
];

export default function AccountNav() {
  return (
    <nav aria-label="Account" className="mb-8 flex flex-wrap gap-3">
      {links.map((link) => (
        <Link key={link.href} href={link.href} className="rounded-[var(--radius-sm)] border border-border px-3 py-2 text-sm font-semibold">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
