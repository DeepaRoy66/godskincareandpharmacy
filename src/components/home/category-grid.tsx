import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { CategorySummary } from "@/features/products/product.types";
import { cn } from "@/lib/utils";

export function CategoryGrid({ categories }: { categories: CategorySummary[] }) {
  if (categories.length === 0) return null;

  const [featured, ...rest] = categories;

  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="Shop by concern"
          title={
            <>
              Start with what your skin is <span className="italic text-moss">asking for.</span>
            </>
          }
          description="No ten-step maze. Browse by concern, find your active, and let a pharmacist help you layer it properly."
          action={
            <Link href="/shop" className="btn btn-outline">
              Browse all products
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-11 grid auto-rows-[13.5rem] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:auto-rows-[14.5rem]">
          {/* Featured category */}
          {featured ? (
            <Reveal className="sm:col-span-2 md:col-span-6 md:row-span-2">
              <Link
                href={`/shop?category=${featured.slug}`}
                className="group relative flex h-full min-h-[27rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-forest p-7 text-cream sm:p-9"
              >
                <Image
                  src={featured.image}
                  alt={featured.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover opacity-90 transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest via-forest/55 to-forest/5"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-forest/30 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-cream/85 backdrop-blur">
                    Most shopped
                  </span>
                  <h3 className="mt-5 max-w-md font-display text-[clamp(2.6rem,4.6vw,4rem)] leading-[0.94] tracking-[-0.025em]">
                    {featured.name}
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/72">{featured.description}</p>
                  <div className="mt-7 flex items-center gap-4">
                    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-cream">
                      Explore {featured.productCount} products
                      <span className="grid size-9 place-items-center rounded-full bg-cream text-forest transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ) : null}

          {/* Supporting categories */}
          {rest.map((category, index) => (
            <Reveal key={category.id} delay={80 + index * 70} className="md:col-span-3">
              <Link
                href={`/shop?category=${category.slug}`}
                className={cn(
                  "group relative flex h-full min-h-[13.5rem] flex-col justify-end overflow-hidden rounded-[2rem] bg-pine p-6 text-cream",
                )}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover opacity-85 transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest via-forest/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="relative">
                  <span className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-sage">
                    {String(index + 2).padStart(2, "0")} · {category.productCount} products
                  </span>
                  <h3 className="mt-2 font-display text-[1.9rem] leading-[1.02] tracking-[-0.015em]">{category.name}</h3>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <p className="line-clamp-2 text-xs leading-relaxed text-cream/65">{category.description}</p>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-all duration-500 group-hover:border-cream group-hover:bg-cream group-hover:text-forest">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
