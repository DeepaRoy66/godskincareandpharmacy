"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import type { ProductSummary } from "@/features/products/product.types";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "all", label: "All picks" },
  { id: "bestsellers", label: "Bestsellers" },
  { id: "serums", label: "Serums" },
  { id: "sun-care", label: "Sun care" },
  { id: "moisturisers", label: "Moisturisers" },
  { id: "cleansers", label: "Cleansers" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function FeaturedProducts({ products }: { products: ProductSummary[] }) {
  const [tab, setTab] = useState<TabId>("all");

  const filtered = useMemo(() => {
    const list =
      tab === "all"
        ? products
        : tab === "bestsellers"
          ? products.filter((product) => product.isBestseller)
          : products.filter((product) => product.categorySlug === tab);
    return list.slice(0, 8);
  }, [products, tab]);

  return (
    <div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={active}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2.5 text-[0.78rem] font-bold transition-all duration-300",
                active
                  ? "border-forest bg-forest text-cream shadow-[0_12px_24px_-14px_rgba(11,42,33,0.7)]"
                  : "border-forest/12 bg-transparent text-forest/65 hover:border-forest/35 hover:text-forest",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {filtered.length > 0 ? (
        <div
          key={tab}
          className="mt-9 grid animate-fade-in grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6"
        >
          {filtered.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-forest/20 px-6 py-14 text-center">
          <p className="font-display text-2xl text-forest">Nothing in this edit just yet.</p>
          <p className="mt-2 text-sm text-ink/55">Explore the full shelf for more pharmacist-approved picks.</p>
        </div>
      )}

      <div className="mt-12 flex justify-center">
        <Link href="/shop" className="btn btn-outline">
          Browse the full shelf
          <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
