import Link from "next/link";
import { Sparkles } from "lucide-react";

const brands = [
  { name: "Minimalist", slug: "minimalist" },
  { name: "The Derma Co.", slug: "the-derma-co" },
  { name: "Cetaphil", slug: "cetaphil" },
  { name: "Pilgrim", slug: "pilgrim" },
  { name: "Fix Derma", slug: "fix-derma" },
];

function BrandRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12" aria-hidden={duplicate || undefined}>
      {brands.map((brand) => (
        <div key={brand.name} className="flex items-center gap-8 sm:gap-12">
          <Link
            href={`/brands#${brand.slug}`}
            tabIndex={duplicate ? -1 : undefined}
            className="whitespace-nowrap font-display text-[2rem] leading-none tracking-[-0.015em] text-cream/85 transition-colors duration-300 hover:text-gold sm:text-[2.7rem]"
          >
            {brand.name}
          </Link>
          <Sparkles className="size-4 shrink-0 text-gold/70" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
}

export function BrandMarquee() {
  return (
    <section aria-label="Brands we stock" className="relative overflow-hidden border-y border-cream/10 bg-forest py-8 text-cream sm:py-9">
      <div className="container-x flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="shrink-0 lg:w-60">
          <span className="eyebrow eyebrow-light">On our shelves</span>
          <p className="mt-2.5 max-w-[16rem] text-xs leading-relaxed text-cream/55">
            The brands your dermatologist recommends — sourced authentic, sealed and batch-checked.
          </p>
        </div>

        <div className="marquee-mask relative min-w-0 flex-1 overflow-hidden">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            <BrandRow />
            <BrandRow duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}
