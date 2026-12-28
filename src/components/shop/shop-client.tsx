"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import type { BrandSummary, CategorySummary, ProductSort, ProductSummary } from "@/features/products/product.types";
import { formatNpr } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ShopClientProps {
  products: ProductSummary[];
  categories: CategorySummary[];
  brands: BrandSummary[];
  initialCategory?: string;
  initialBrand?: string;
  initialQuery?: string;
}

const SORT_OPTIONS: { value: ProductSort; label: string }[] = [
  { value: "featured", label: "Sort: Featured" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "newest", label: "Newest arrivals" },
];

const PAGE_SIZE = 9;

export function ShopClient({ products, categories, brands, initialCategory, initialBrand, initialQuery }: ShopClientProps) {
  const [search, setSearch] = useState(initialQuery ?? "");
  const [category, setCategory] = useState(initialCategory ?? "all");
  const [brand, setBrand] = useState(initialBrand ?? "all");
  const [sort, setSort] = useState<ProductSort>("featured");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // A header search or category link can navigate to /shop while this component
  // is already mounted — keep local filters in sync with the new URL params.
  useEffect(() => {
    setSearch(initialQuery ?? "");
    setCategory(initialCategory ?? "all");
    setBrand(initialBrand ?? "all");
  }, [initialQuery, initialCategory, initialBrand]);

  const activeFilterCount = (category !== "all" ? 1 : 0) + (brand !== "all" ? 1 : 0) + (search.trim() ? 1 : 0);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = products.filter((product) => {
      if (category !== "all" && product.categorySlug !== category) return false;
      if (brand !== "all" && product.brandSlug !== brand) return false;
      if (term) {
        const haystack = `${product.name} ${product.brandName} ${product.categoryName} ${product.skinConcern}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case "newest":
        sorted.sort((a, b) => b.id - a.id);
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(b.isBestseller) - Number(a.isBestseller) ||
            Number(b.isFeatured) - Number(a.isFeatured) ||
            b.rating - a.rating,
        );
    }
    return sorted;
  }, [products, search, category, brand, sort]);

  // Reset pagination whenever the result set changes.
  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [search, category, brand, sort]);

  // Keep filters shareable in the URL without triggering a navigation.
  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (brand !== "all") params.set("brand", brand);
    if (search.trim()) params.set("q", search.trim());
    const queryString = params.toString();
    window.history.replaceState(null, "", queryString ? `/shop?${queryString}` : "/shop");
  }, [category, brand, search]);

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setBrand("all");
    setSort("featured");
  };

  const shown = filtered.slice(0, visible);
  const activeCategory = categories.find((item) => item.slug === category);
  const activeBrand = brands.find((item) => item.slug === brand);

  return (
    <div className="container-x pb-10">
      {/* Filter bar */}
      <div className="rounded-[2rem] border border-forest/10 bg-white/65 p-5 shadow-card sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-moss" aria-hidden="true" />
            <label htmlFor="shop-search" className="sr-only">
              Search the shelf
            </label>
            <input
              id="shop-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search products, brands or concerns…"
              className="field h-12 rounded-full pl-11 pr-4"
            />
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="shop-sort" className="sr-only">
              Sort products
            </label>
            <div className="relative flex-1 lg:w-56">
              <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-moss" aria-hidden="true" />
              <select
                id="shop-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as ProductSort)}
                className="field h-12 appearance-none rounded-full pl-11 pr-8 font-semibold"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            {activeFilterCount > 0 ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex h-12 shrink-0 items-center gap-1.5 rounded-full border border-forest/15 px-4 text-xs font-bold uppercase tracking-[0.1em] text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
              >
                <X className="size-3.5" aria-hidden="true" />
                Clear
              </button>
            ) : null}
          </div>
        </div>

        {/* Categories */}
        <div className="mt-5 border-t border-forest/8 pt-5">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={category === "all"}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 text-[0.78rem] font-bold transition",
                category === "all"
                  ? "border-forest bg-forest text-cream"
                  : "border-forest/12 text-forest/65 hover:border-forest/35 hover:text-forest",
              )}
            >
              All products <span className="opacity-60">({products.length})</span>
            </button>
            {categories.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setCategory(item.slug)}
                aria-pressed={category === item.slug}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2 text-[0.78rem] font-bold transition",
                  category === item.slug
                    ? "border-forest bg-forest text-cream"
                    : "border-forest/12 text-forest/65 hover:border-forest/35 hover:text-forest",
                )}
              >
                {item.name} <span className="opacity-60">({item.productCount})</span>
              </button>
            ))}
          </div>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/40">Brand</span>
            <button
              type="button"
              onClick={() => setBrand("all")}
              aria-pressed={brand === "all"}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                brand === "all" ? "bg-mist text-forest" : "text-ink/50 hover:bg-mist/60 hover:text-forest",
              )}
            >
              All brands
            </button>
            {brands.map((item) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => setBrand(item.slug)}
                aria-pressed={brand === item.slug}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs font-semibold transition",
                  brand === item.slug ? "bg-mist text-forest" : "text-ink/50 hover:bg-mist/60 hover:text-forest",
                )}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results meta */}
      <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-[2rem] leading-none tracking-[-0.02em] text-forest">
            {activeCategory ? activeCategory.name : activeBrand ? activeBrand.name : search.trim() ? `Results for “${search.trim()}”` : "The full shelf"}
          </h2>
          <p className="mt-2 text-sm text-ink/55">
            Showing {shown.length} of {filtered.length} {filtered.length === 1 ? "product" : "products"}
            {activeCategory ? ` · ${activeCategory.description}` : ""}
          </p>
        </div>
        {filtered.length > 0 ? (
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/40">
            From {formatNpr(Math.min(...filtered.map((product) => product.price)))}
          </p>
        ) : null}
      </div>

      {/* Grid */}
      {shown.length > 0 ? (
        <>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {shown.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 3} />
            ))}
          </div>

          {visible < filtered.length ? (
            <div className="mt-12 flex flex-col items-center gap-3">
              <button type="button" onClick={() => setVisible((count) => count + PAGE_SIZE)} className="btn btn-primary">
                Show more products
                <ArrowRight className="icon-arrow size-4 rotate-90" aria-hidden="true" />
              </button>
              <p className="text-xs text-ink/45">
                {visible} of {filtered.length} shown
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <div className="mt-10 flex flex-col items-center rounded-[2rem] border border-dashed border-forest/20 bg-cream/50 px-6 py-16 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-paper text-forest shadow-card">
            <Search className="size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-[2rem] leading-tight text-forest">Nothing on the shelf matches that.</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/58">
            Try a different spelling, a broader term like &ldquo;sunscreen&rdquo;, or clear the filters. Our pharmacists
            can also source specific products on request.
          </p>
          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button type="button" onClick={resetFilters} className="btn btn-primary btn-sm">
              Clear all filters
            </button>
            <Link href="/contact" className="btn btn-outline btn-sm">
              Ask us to source it
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
