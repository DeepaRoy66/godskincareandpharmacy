import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Leaf, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";

const stats = [
  { value: "3", label: "Branches across Nepal" },
  { value: "40+", label: "Curated brands & essentials" },
  { value: "100%", label: "Authentic, sealed stock" },
  { value: "1:1", label: "Pharmacist-led guidance" },
];

const trustPoints = ["100% authentic products", "Pharmacist-led guidance", "Free skin consultation"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream/70 pb-14 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
      {/* Ambient decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-10 size-[32rem] rounded-full bg-mist/80 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 size-[26rem] rounded-full bg-[#efdcc4]/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="text-stroke-forest pointer-events-none absolute -right-8 top-16 hidden select-none font-display text-[24vw] leading-none opacity-50 xl:block"
        aria-hidden="true"
      >
        GOD
      </div>

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Copy */}
        <div className="lg:col-span-7 lg:pr-8">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/12 bg-paper/70 py-1.5 pl-2 pr-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-2.5 py-1 text-[0.6rem] tracking-[0.12em] text-cream">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                Janakpur
              </span>
              The first skincare pharmacy in Madhesh
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 font-display text-[clamp(3.6rem,7.8vw,7.6rem)] leading-[0.87] tracking-[-0.035em] text-forest">
              A higher
              <br />
              standard of
              <br />
              <span className="relative inline-block italic text-moss">
                skin &amp; self-care.
                <svg
                  viewBox="0 0 420 18"
                  fill="none"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-clay/70 sm:-bottom-3"
                  aria-hidden="true"
                >
                  <path d="M4 12C96 3 228 2 416 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-8 max-w-xl text-[1.02rem] leading-[1.8] text-ink/68 sm:text-[1.08rem]">
              Pharmacist-led skincare and pharmacy essentials under one roof — Minimalist, The Derma Co., Cetaphil,
              Pilgrim and Fix Derma, chosen for your skin and not for a trend. Now in{" "}
              <strong className="font-semibold text-forest">Janakpur, Bardibas and Kathmandu.</strong>
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/shop" className="btn btn-primary btn-lg">
                Shop skincare
                <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
              </Link>
              <Link href="#consultation" className="btn btn-outline btn-lg">
                Book a free consultation
                <ArrowDown className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={330}>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2 text-[0.8rem] font-semibold text-forest/75">
                  <span className="grid size-5 place-items-center rounded-full bg-forest text-cream">
                    <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={400}>
            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-forest/12 pt-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <span className="block font-display text-[2.6rem] leading-none tracking-[-0.02em] text-forest">
                      {stat.value}
                    </span>
                    <span className="mt-2 block max-w-[9.5rem] text-[0.72rem] font-semibold uppercase leading-relaxed tracking-[0.1em] text-ink/48">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* Visual */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[27rem] lg:mr-0">
            <Reveal delay={150}>
              <div className="relative">
                <div
                  className="absolute -inset-4 -z-10 rounded-[17rem_17rem_3rem_3rem] border border-forest/10"
                  aria-hidden="true"
                />
                <Parallax speed={-26}>
                  <div className="arch relative aspect-[4/5] overflow-hidden bg-sand shadow-soft">
                    <Image
                      src="/images/hero-skincare.webp"
                      alt="Amber serum bottles, a ceramic moisturiser jar and botanical leaves arranged on green linen in warm window light"
                      fill
                      priority
                      sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 92vw"
                      className="object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </Parallax>
              </div>
            </Reveal>

            {/* Floating badge — top left */}
            <Parallax speed={58} className="absolute left-0 top-10 z-20 sm:-left-7">
              <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                <span className="grid size-10 place-items-center rounded-xl bg-forest text-cream">
                  <ShieldCheck className="size-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[0.6rem] font-bold uppercase tracking-[0.16em] text-moss">Madhesh&apos;s first</span>
                  <span className="block font-display text-lg leading-tight text-forest">Skincare pharmacy</span>
                </span>
              </div>
            </Parallax>

            {/* Rotating seal */}
            <Parallax speed={-40} className="absolute -left-3 bottom-24 z-20 sm:-left-10">
              <div className="relative grid size-24 place-items-center rounded-full border border-forest/10 bg-paper shadow-card sm:size-28">
                <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
                  <defs>
                    <path id="hero-seal-path" d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" />
                  </defs>
                  <text className="fill-forest text-[8px] font-bold uppercase" style={{ letterSpacing: "0.16em" }}>
                    <textPath href="#hero-seal-path" startOffset="0">
                      Authentic · Pharmacist-led · Janakpur ·
                    </textPath>
                  </text>
                </svg>
                <span className="grid size-11 place-items-center rounded-full bg-forest text-cream">
                  <Leaf className="size-5" strokeWidth={1.7} aria-hidden="true" />
                </span>
              </div>
            </Parallax>

            {/* Floating product card — bottom right */}
            <Parallax speed={46} className="absolute -bottom-5 right-1 z-20 sm:-right-6">
              <Link
                href="/shop/cetaphil-moisturising-cream"
                className="glass group flex w-[17.5rem] items-center gap-3 rounded-2xl p-2.5 pr-4 shadow-card transition hover:bg-paper"
              >
                <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                  <Image
                    src="/images/product-cream.webp"
                    alt="Cetaphil Moisturising Cream"
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1 text-[0.58rem] font-bold uppercase tracking-[0.15em] text-moss">
                    <Sparkles className="size-3 text-gold" aria-hidden="true" />
                    Pharmacist pick
                  </span>
                  <span className="mt-1 block font-display text-[1.02rem] leading-[1.08] text-forest">
                    Cetaphil Moisturising Cream
                  </span>
                  <span className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-forest">NPR 2,299</span>
                    <span className="inline-flex items-center gap-0.5 text-[0.65rem] font-bold text-clay">
                      View
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </Parallax>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="container-x relative mt-14 hidden lg:block">
        <div className="flex items-center justify-between border-t border-forest/10 pt-6 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink/45">
          <span className="inline-flex items-center gap-2">
            <MapPin className="size-3.5 text-moss" aria-hidden="true" />
            Janakpur · Bardibas · Kathmandu
          </span>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
            Minimalist · The Derma Co. · Cetaphil · Pilgrim · Fix Derma
          </span>
          <span>Open 6 days a week</span>
        </div>
      </div>
    </section>
  );
}
