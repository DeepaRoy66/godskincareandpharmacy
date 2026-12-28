import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Globe2, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/shop/product-card";
import { Reveal } from "@/components/ui/reveal";
import { formatNpr } from "@/lib/format";
import { productService } from "@/server/container";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Brands we stock",
  description:
    "Minimalist, The Derma Co., Cetaphil, Pilgrim and Fix Derma — 100% authentic skincare brands, curated and explained by GOD Skincare & Pharmacy.",
};

export default function BrandsPage() {
  const brands = productService.listBrands().map((brand) => ({
    ...brand,
    detail: productService.getBrand(brand.slug),
  }));

  return (
    <>
      <section className="relative overflow-hidden border-b border-forest/8 bg-cream/65 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div
          className="pointer-events-none absolute -left-24 top-10 size-[26rem] rounded-full bg-mist/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-forest">Brands</span>
          </nav>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="eyebrow">Brands on our shelves</span>
                <h1 className="mt-5 font-display text-[clamp(3.1rem,6.6vw,6rem)] leading-[0.9] tracking-[-0.032em] text-forest">
                  Dermatologist-loved.
                  <br />
                  <span className="italic text-moss">Pharmacist-approved.</span>
                </h1>
                <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                  We keep our brand list short on purpose. Every name here earns its place through clinical backing,
                  consistent quality and real results on skin like ours.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-4">
              <Reveal delay={120}>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {brands.map((brand) => (
                    <a
                      key={brand.slug}
                      href={`#${brand.slug}`}
                      className="rounded-full border border-forest/15 bg-paper/70 px-4 py-2 text-xs font-bold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
                    >
                      {brand.name}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="container-x">
        {brands.map((brand, index) => {
          const prices = brand.detail.products.map((product) => product.price);
          const fromPrice = prices.length > 0 ? Math.min(...prices) : 0;

          return (
            <section
              key={brand.slug}
              id={brand.slug}
              className="grid scroll-mt-28 gap-9 border-b border-forest/8 py-14 last:border-b-0 sm:py-16 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <Reveal>
                  <div className="sticky top-28 rounded-[2rem] border border-forest/10 bg-cream/65 p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.68rem] font-bold tracking-[0.2em] text-ink/35">
                        {String(index + 1).padStart(2, "0")} / {String(brands.length).padStart(2, "0")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/12 bg-paper px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-moss">
                        <Globe2 className="size-3" aria-hidden="true" />
                        {brand.origin}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-[clamp(2.6rem,4vw,3.7rem)] leading-[0.95] tracking-[-0.025em] text-forest">
                      {brand.name}
                    </h2>
                    <p className="mt-2 text-sm font-semibold text-clay">{brand.tagline}</p>
                    <p className="mt-4 text-sm leading-relaxed text-ink/65">{brand.description}</p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-forest/10 pt-5 text-xs font-semibold text-ink/50">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
                        {brand.productCount} products in stock
                      </span>
                      {fromPrice > 0 ? <span>From {formatNpr(fromPrice)}</span> : null}
                    </div>

                    <Link href={`/shop?brand=${brand.slug}`} className="btn btn-primary btn-sm mt-6 w-full sm:w-auto">
                      Shop {brand.name}
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Reveal>
              </div>

              <div className="lg:col-span-8">
                <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 xl:grid-cols-3">
                  {brand.detail.products.map((product, productIndex) => (
                    <Reveal key={product.id} delay={productIndex * 60}>
                      <ProductCard product={product} />
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="container-x pb-6 pt-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-forest p-8 text-cream sm:p-10 lg:flex-row lg:items-center">
            <div>
              <span className="eyebrow eyebrow-light">Can&apos;t find a brand?</span>
              <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.025em]">
                Ask us to source it <span className="italic text-sage">for you.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/62">
                If it is available through authorised channels in Nepal, our team will try to bring it in — and let you
                know honestly if it is not worth the wait.
              </p>
            </div>
            <Link href="/contact" className="btn btn-light btn-lg shrink-0">
              Send a request
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
