"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import Wordmark from "@/components/common/Wordmark";
import { announcement, primaryNav } from "@/config/navigation";
import { useCartStore } from "@/store/cartStore";
import { useUiStore } from "@/store/uiStore";
import { useWishlistStore } from "@/store/wishlistStore";

export default function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const cartCount = useCartStore((state) => state.items.reduce((sum, item) => sum + item.quantity, 0));
  const wishCount = useWishlistStore((state) => state.ids.length);
  const openCart = useUiStore((state) => state.openCart);
  const mobileNavOpen = useUiStore((state) => state.mobileNavOpen);
  const openMobileNav = useUiStore((state) => state.openMobileNav);
  const closeMobileNav = useUiStore((state) => state.closeMobileNav);

  function onSearch(event) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/search?q=${encodeURIComponent(term)}` : "/search");
    closeMobileNav();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 backdrop-blur">
      <div className="bg-primary px-4 py-2 text-center text-xs text-white">
        {announcement.text}{" "}
        <Link href={announcement.href} className="underline">
          {announcement.linkLabel}
        </Link>
      </div>
      <div className="container-page flex items-center gap-2 py-3 sm:gap-4">
        <button type="button" className="min-h-11 min-w-11 shrink-0 xl:hidden" aria-label="Open menu" onClick={openMobileNav}>
          <Menu />
        </button>
        <Wordmark className="shrink-0" />
        <nav className="ml-4 hidden items-center gap-5 xl:flex" aria-label="Primary">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>
        <form onSubmit={onSearch} className="ml-auto hidden min-w-0 flex-1 max-w-sm md:block" role="search">
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <div className="flex items-center rounded-[var(--radius-sm)] border border-border bg-background px-3">
            <Search size={16} aria-hidden="true" />
            <input
              id="site-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search oral care"
              className="min-h-11 w-full bg-transparent px-2 outline-none"
            />
          </div>
        </form>
        <div className="ml-auto flex shrink-0 items-center md:ml-0">
          <Link href="/search" className="inline-flex min-h-11 min-w-11 items-center justify-center md:hidden" aria-label="Search">
            <Search />
          </Link>
          <Link href="/account" className="inline-flex min-h-11 min-w-11 items-center justify-center" aria-label="Account">
            <User />
          </Link>
          <Link href="/wishlist" className="relative inline-flex min-h-11 min-w-11 items-center justify-center" aria-label="Wishlist">
            <Heart />
            {wishCount ? <span className="absolute right-1 top-1 text-[10px] font-bold">{wishCount}</span> : null}
          </Link>
          <button type="button" className="relative inline-flex min-h-11 min-w-11 items-center justify-center" aria-label="Open cart" onClick={openCart}>
            <ShoppingBag />
            {cartCount ? <span className="absolute right-1 top-1 text-[10px] font-bold">{cartCount}</span> : null}
          </button>
        </div>
      </div>
      {mobileNavOpen ? (
        <div className="border-t border-border bg-surface px-4 py-4 xl:hidden">
          <form onSubmit={onSearch} className="mb-4 md:hidden" role="search">
            <label htmlFor="mobile-search" className="sr-only">
              Search products
            </label>
            <input
              id="mobile-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search oral care"
              className="min-h-11 w-full rounded-[var(--radius-sm)] border border-border px-3"
            />
          </form>
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {primaryNav.map((item) => (
              <Link key={item.href} href={item.href} className="py-2 font-semibold" onClick={closeMobileNav}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
