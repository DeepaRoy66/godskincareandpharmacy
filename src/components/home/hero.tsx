import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Leaf, MapPin, Sparkles } from "lucide-react";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";

const stats = [
  { value: "3", label: "Branches across Nepal" },
  { value: "40+", label: "Curated brands & essentials" },
  { value: "100%", label: "Authentic, sealed stock" },
  { value: "1:1", label: "Pharmacist-led guidance" },
];

const trustPoints = ["100% authentic products", "Pharmacist-led guidance", "Free skin consultation"];

const founder = {
  name: "Avinash Tiwary",
  role: "Founder & Owner",
  established: "Est. 2083",
};

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-14 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
      {/* Ambient decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-10 size-[32rem] rounded-full bg-mist/55 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 size-[26rem] rounded-full bg-[#efdcc4]/40 blur-3xl"
        aria-hidden="true"
      />
      <Parallax speed={90} className="pointer-events-none absolute -right-8 top-16 hidden select-none xl:block">
        <div className="text-stroke-forest font-display text-[24vw] leading-none opacity-50" aria-hidden="true">
          GOD
        </div>
      </Parallax>

      <div className="container-x relative grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-8">
        {/* Copy */}
        <Parallax speed={26} className="lg:col-span-7 lg:pr-8">
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/12 bg-paper/70 py-1.5 pl-2 pr-4 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-2.5 py-1 text-[0.6rem] tracking-[0.12em] text-cream">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
                Janakpur
              </span>
              Trusted skincare pharmacy since 2083
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-7 font-display text-[clamp(2.9rem,6.3vw,6.2rem)] leading-[0.9] tracking-[-0.035em] text-forest">
              Madhesh First
              <br />
              Skincare
              <br />
              <span className="relative inline-block italic text-moss">
                Pharmacy.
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
        </Parallax>

        {/* Visual */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[27rem] lg:mr-0">
            <Reveal delay={150}>
              <div className="relative">
                <div
                  className="absolute -inset-4 -z-10 rounded-[17rem_17rem_3rem_3rem] border border-forest/10"
                  aria-hidden="true"
                />
                <div className="arch relative aspect-[4/5] overflow-hidden bg-sand shadow-soft">
                  <Parallax speed={-72} className="absolute -inset-y-[15%] inset-x-0">
                    <Image
                      src="/images/hero-skincare.webp"
                      alt="Amber serum bottles, a ceramic moisturiser jar and botanical leaves arranged on green linen in warm window light"
                      fill
                      priority
                      sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 92vw"
                      className="scale-[1.08] object-cover"
                    />
                  </Parallax>
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Reveal>

            {/* Rotating seal */}
            <Parallax speed={-72} className="absolute -left-3 bottom-24 z-20 sm:-left-10">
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

            {/* Floating founder card — bottom right */}
            <Parallax speed={64} className="absolute -bottom-5 right-1 z-20 sm:-right-6">
              <div className="relative flex w-[18.5rem] items-center gap-3.5 rounded-2xl border border-brand/20 bg-white p-3 pr-5 shadow-[0_26px_55px_-26px_rgba(232,118,45,0.65)]">
                <span
                  aria-hidden="true"
                  className="grid size-[4.25rem] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand to-brand-deep font-display text-[1.75rem] leading-none text-white"
                >
                  AT
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-brand">
                    <Sparkles className="size-3.5 text-brand" aria-hidden="true" />
                    {founder.role}
                  </span>
                  <span className="mt-1.5 block font-display text-[1.35rem] leading-none tracking-[-0.01em] text-forest">
                    {founder.name}
                  </span>
                  <span className="mt-2 inline-flex items-center rounded-full bg-brand-soft px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-brand-deep">
                    {founder.established}
                  </span>
                </span>
              </div>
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
