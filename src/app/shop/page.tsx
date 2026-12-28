import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import { ShopClient } from "@/components/shop/shop-client";
import { Reveal } from "@/components/ui/reveal";
import { branchService, productService } from "@/server/container";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop skincare & pharmacy essentials",
  description:
    "Shop 100% authentic skincare from Minimalist, The Derma Co., Cetaphil, Pilgrim and Fix Derma at GOD Skincare & Pharmacy. Filter by concern, brand and price in NPR.",
};

interface ShopPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const products = productService.list({ sort: "featured" });
  const categories = productService.listCategories();
  const brands = productService.listBrands();
  const branches = branchService.options();

  const categoryParam = first(params.category);
  const brandParam = first(params.brand);
  const queryParam = first(params.q)?.slice(0, 80);

  const initialCategory = categories.some((item) => item.slug === categoryParam) ? categoryParam : undefined;
  const initialBrand = brands.some((item) => item.slug === brandParam) ? brandParam : undefined;

  return (
    <>
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-forest/8 bg-cream/65 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div
          className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-mist/80 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="text-stroke-forest pointer-events-none absolute -bottom-10 right-4 hidden select-none font-display text-[15rem] leading-none opacity-40 lg:block"
          aria-hidden="true"
        >
          Shelf
        </div>

        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-forest">Shop</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <Reveal>
              <span className="eyebrow">The full shelf</span>
              <h1 className="mt-5 font-display text-[clamp(3.1rem,6.6vw,6rem)] leading-[0.9] tracking-[-0.032em] text-forest">
                Curated for <span className="italic text-moss">real skin.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                Every formula here has been chosen — or approved by our pharmacists — for Nepali skin and climate. No
                gimmicks, no mystery ingredients, no fakes.
              </p>
            </Reveal>
          </div>

          <Reveal delay={120} className="mt-8">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.72rem] font-bold uppercase tracking-[0.14em] text-ink/45">
              <span className="inline-flex items-center gap-2">
                <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
                {products.length} products
              </span>
              <span>{brands.length} brands</span>
              <span>{categories.length} concerns</span>
              <span>{branches.length} branches</span>
              <span>Free pickup at any branch</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <ShopClient
          products={products}
          categories={categories}
          brands={brands}
          initialCategory={initialCategory}
          initialBrand={initialBrand}
          initialQuery={queryParam}
        />
      </section>
    </>
  );
}
