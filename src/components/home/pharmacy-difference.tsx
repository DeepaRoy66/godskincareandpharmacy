import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";

const pillars = [
  {
    number: "01",
    title: "Pharmacist-first, always",
    copy: "Every recommendation starts with a conversation — your skin, your history, your budget — not with a bestseller list.",
  },
  {
    number: "02",
    title: "Only what we would use ourselves",
    copy: "100% authentic, batch-checked stock from authorised distributors, stored the way each formula needs to be stored.",
  },
  {
    number: "03",
    title: "Three branches, one standard",
    copy: "Janakpur, Bardibas and Kathmandu share the same catalogue, the same prices and the same standard of care.",
  },
];

export function PharmacyDifference() {
  return (
    <section className="relative isolate flex min-h-[44rem] items-center overflow-hidden bg-forest py-24 text-cream sm:py-28 lg:min-h-[48rem]">
      {/* Parallax background */}
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <Parallax speed={75} className="absolute inset-x-0 -inset-y-[12%]">
          <Image
            src="/images/store-interior.webp"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/88 to-forest/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-transparent to-forest/35" />
      </div>

      <div className="container-x relative grid w-full gap-14 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Reveal>
            <span className="eyebrow eyebrow-light">The GOD difference</span>
            <h2 className="mt-5 max-w-2xl font-display text-[clamp(2.7rem,5.4vw,5.2rem)] leading-[0.93] tracking-[-0.028em]">
              Not just a pharmacy.
              <br />
              <span className="italic text-sage">A skin health destination.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-cream/68">
              Anyone can stack shelves with serums. We opened GOD to do the harder part — help you understand what
              your skin needs, what to skip, and how to use what you buy.
            </p>
          </Reveal>

          <ul className="mt-11 space-y-0 border-t border-cream/15">
            {pillars.map((pillar, index) => (
              <Reveal as="li" key={pillar.number} delay={100 + index * 90} className="border-b border-cream/15">
                <div className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                  <span className="font-mono text-xs font-bold tracking-[0.2em] text-gold sm:col-span-2">
                    {pillar.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-[1.7rem] leading-tight tracking-[-0.01em] text-cream">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-cream/62">{pillar.copy}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <Parallax speed={-42} className="lg:ml-auto lg:max-w-sm">
            <Reveal delay={200}>
              <div className="glass-dark rounded-[2rem] p-6 sm:p-7">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-sage">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  Flagship · Janakpur
                </span>
                <blockquote className="mt-6 font-display text-[1.9rem] leading-[1.12] tracking-[-0.015em] text-cream">
                  &ldquo;We would rather sell you one right product than five you don&apos;t need.&rdquo;
                </blockquote>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-cream/50">
                  The GOD pharmacy team
                </p>

                <div className="mt-7 flex items-start gap-3 border-t border-cream/15 pt-5 text-sm text-cream/70">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                  <p>
                    Open today · 8:00 AM – 8:30 PM
                    <br />
                    <span className="text-cream/45">Walk-ins welcome, or book ahead.</span>
                  </p>
                </div>

                <Link href="/branches" className="btn btn-light btn-sm mt-6 w-full">
                  Find your nearest branch
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
