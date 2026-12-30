"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, MapPin, Menu, Phone, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Logo } from "@/components/ui/logo";
import { mainNav, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const POPULAR_SEARCHES = ["Sunscreen", "Salicylic acid", "Cetaphil", "Vitamin C", "Retinol"];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, hydrated, openCart } = useCart();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      const timer = window.setTimeout(() => searchInputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : "/shop");
    setSearchOpen(false);
  };

  const runSearch = (term: string) => {
    router.push(`/shop?q=${encodeURIComponent(term)}`);
    setSearchOpen(false);
    setQuery("");
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="relative z-20 overflow-hidden bg-brand text-white">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[0.68rem] font-semibold tracking-[0.08em]">
          <p className="flex items-center gap-2 truncate">
            <Sparkles className="size-3.5 shrink-0 text-white/85" aria-hidden="true" />
            <span className="truncate">The first skincare pharmacy in Madhesh Pradesh</span>
          </p>
          <div className="hidden items-center gap-6 sm:flex">
            <span className="text-white/80">Free 1:1 skin consultation at all branches</span>
            <Link href="/branches" className="inline-flex items-center gap-1.5 text-white transition hover:text-white/80">
              Find a branch
              <ArrowRight className="size-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={cn(
          "relative z-10 border-b border-brand/10 bg-brand-soft text-forest transition-shadow duration-500",
          scrolled ? "shadow-[0_18px_40px_-28px_rgba(232,118,45,0.45)]" : "",
        )}
      >
        <nav aria-label="Primary" className="container-x flex h-[4.6rem] items-center justify-between gap-4">
          <Logo />

          <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "link-underline text-[0.82rem] font-semibold tracking-[0.01em] transition-colors",
                    isActive(item.href) ? "text-brand" : "text-forest/70 hover:text-brand",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen((open) => !open)}
              aria-label={searchOpen ? "Close search" : "Search products"}
              aria-expanded={searchOpen}
              className="grid size-10 place-items-center rounded-full text-forest transition hover:bg-brand/10 hover:text-brand"
            >
              {searchOpen ? <X className="size-[1.15rem]" aria-hidden="true" /> : <Search className="size-[1.15rem]" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag${hydrated && count > 0 ? `, ${count} ${count === 1 ? "item" : "items"}` : ""}`}
              className="relative grid size-10 place-items-center rounded-full text-forest transition hover:bg-brand/10 hover:text-brand"
            >
              <ShoppingBag className="size-[1.15rem]" aria-hidden="true" />
              {hydrated && count > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 grid min-w-[1.15rem] place-items-center rounded-full bg-brand px-1 text-[0.62rem] font-bold leading-[1.15rem] text-white">
                  {count > 99 ? "99+" : count}
                </span>
              ) : null}
            </button>

            <Link href="/#consultation" className="btn btn-brand btn-sm ml-1 hidden sm:inline-flex">
              Book consultation
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="grid size-10 place-items-center rounded-full text-forest transition hover:bg-brand/10 hover:text-brand lg:hidden"
            >
              <Menu className="size-[1.3rem]" aria-hidden="true" />
            </button>
          </div>
        </nav>

        {/* Search panel */}
        <div
          className={cn(
            "absolute inset-x-0 top-full origin-top border-b border-brand/10 bg-brand-soft/95 backdrop-blur-xl transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
            searchOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0",
          )}
        >
          <div className="container-x py-7">
            <form onSubmit={submitSearch} role="search" className="flex items-center gap-3 border-b border-brand/20 pb-3">
              <Search className="size-5 shrink-0 text-brand" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search serums, sunscreen, brands…"
                aria-label="Search products"
                tabIndex={searchOpen ? 0 : -1}
                className="w-full bg-transparent font-display text-2xl text-forest outline-none placeholder:text-forest/30 sm:text-3xl"
              />
              <button type="submit" className="btn btn-brand btn-sm shrink-0">
                Search
              </button>
            </form>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink/45">Popular</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  tabIndex={searchOpen ? 0 : -1}
                  onClick={() => runSearch(term)}
                  className="rounded-full border border-brand/15 px-3.5 py-1.5 text-xs font-semibold text-forest/75 transition hover:border-brand hover:bg-brand hover:text-white"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {searchOpen ? (
          <button
            type="button"
            aria-label="Close search"
            tabIndex={-1}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 top-[6.85rem] -z-10 cursor-default bg-brand/15 backdrop-blur-[2px]"
          />
        ) : null}
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[95] flex flex-col bg-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          menuOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0",
        )}
        aria-hidden={!menuOpen}
      >
        <div className="flex h-[4.6rem] shrink-0 items-center justify-between border-b border-brand/10 bg-brand-soft px-5 text-forest">
          <Logo />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            tabIndex={menuOpen ? 0 : -1}
            className="grid size-11 place-items-center rounded-full border border-brand/25 text-forest transition hover:bg-brand hover:text-white"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-5 pb-8 pt-5 sm:px-8">
          <ul className="space-y-1">
            {mainNav.map((item, index) => (
              <li key={item.href} className="border-b border-brand/10">
                <Link
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between py-3.5"
                >
                  <span
                    className={cn(
                      "font-display text-[2.35rem] leading-none tracking-[-0.02em]",
                      isActive(item.href) ? "text-brand" : "text-forest/60",
                    )}
                  >
                    {item.label}
                  </span>
                  <span className="font-mono text-[0.65rem] tracking-widest text-ink/35">0{index + 1}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-auto space-y-3 pt-8">
            <Link href="/#consultation" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className="btn btn-brand w-full">
              Book a free consultation
              <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/shop" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className="btn btn-outline btn-sm w-full">
                Shop skincare
              </Link>
              <Link href="/branches" tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)} className="btn btn-outline btn-sm w-full">
                <MapPin className="size-3.5" aria-hidden="true" />
                Branches
              </Link>
            </div>
            <a href={siteConfig.phoneHref} tabIndex={menuOpen ? 0 : -1} className="flex items-center justify-center gap-2 pt-2 text-xs font-semibold text-ink/55">
              <Phone className="size-3.5" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
