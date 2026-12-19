import Link from "next/link";
import { brand } from "@/config/brand";

export default function Wordmark({ className = "" }) {
  return (
    <Link href="/" className={`font-serif text-base tracking-[0.08em] text-primary sm:text-2xl sm:tracking-[0.18em] ${className}`} aria-label={brand.logo.ariaLabel}>
      {brand.name}
    </Link>
  );
}
