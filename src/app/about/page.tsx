import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, HeartHandshake, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About our pharmacy",
  description:
    "GOD Skincare & Pharmacy began as the first dedicated skincare pharmacy in Madhesh Pradesh. Read our story, our values and how we care for skin across Janakpur, Bardibas and Kathmandu.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Honesty over hype",
    copy: "If a product will not help your concern, we will tell you — even if it is the most expensive thing on the shelf. A smaller, simpler routine is always a win.",
  },
  {
    icon: MessageCircle,
    title: "Guidance before the sale",
    copy: "Every visit starts with listening. We ask about your skin, your routine, your budget and your history before we recommend anything.",
  },
  {
    icon: ShieldCheck,
    title: "Authenticity, no shortcuts",
    copy: "We source through authorised distributors, check batch codes and expiry dates, and store products the way the formulator intended. No exceptions.",
  },
  {
    icon: Sparkles,
    title: "Care beyond checkout",
    copy: "Follow-up questions are welcome. Call or drop in after a few weeks — we will adjust your routine and help you stick with what works.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-forest/8 bg-cream/65 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div
          className="pointer-events-none absolute -right-24 top-4 size-[28rem] rounded-full bg-mist/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-forest">About</span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <Reveal>
              <span className="eyebrow">Our story</span>
              <h1 className="mt-5 font-display text-[clamp(3.1rem,6.8vw,6.2rem)] leading-[0.9] tracking-[-0.033em] text-forest">
                Born in Janakpur.
                <br />
                Built on a <span className="italic text-moss">simple belief.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-[1rem] leading-[1.8] text-ink/65">
                That looking after your skin should not feel like a gamble — and that a pharmacy can be so much more
                than a counter where boxes are handed over.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="eyebrow">Why we opened</span>
              <h2 className="mt-5 font-display text-[clamp(2.5rem,4.6vw,4.1rem)] leading-[0.96] tracking-[-0.026em] text-forest">
                The first skincare pharmacy in <span className="italic text-moss">Madhesh Pradesh.</span>
              </h2>
              <div className="prose-god mt-6">
                <p>
                  People across Janakpur were ordering serums and sunscreens from social media, guessing at
                  concentrations, mixing actives that should never meet, and paying far too much for products with no one
                  to ask when something went wrong.
                </p>
                <p>
                  We saw a gap that was not about products — it was about{" "}
                  <strong className="font-semibold text-forest">guidance</strong>. So we opened GOD Skincare &amp;
                  Pharmacy with a curated shelf of dermatologist-loved brands and a pharmacist whose job is to listen
                  first. Minimalist, The Derma Co., Cetaphil, Pilgrim and Fix Derma found a home under one roof, all
                  100% authentic.
                </p>
                <p>
                  The response was immediate. What began as one store at Janaki Chowk grew into a second branch in
                  Bardibas and, in time, our expansion into Kathmandu. The cities are different; the standard of care
                  has not changed.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-5 border-t border-forest/12 pt-7">
                <div>
                  <span className="block font-display text-[2.4rem] leading-none text-forest">1st</span>
                  <span className="mt-1.5 block text-[0.66rem] font-bold uppercase tracking-[0.13em] text-ink/45">
                    Skincare pharmacy in Madhesh
                  </span>
                </div>
                <div>
                  <span className="block font-display text-[2.4rem] leading-none text-forest">3</span>
                  <span className="mt-1.5 block text-[0.66rem] font-bold uppercase tracking-[0.13em] text-ink/45">
                    Branches across Nepal
                  </span>
                </div>
                <div>
                  <span className="block font-display text-[2.4rem] leading-none text-forest">5+</span>
                  <span className="mt-1.5 block text-[0.66rem] font-bold uppercase tracking-[0.13em] text-ink/45">
                    Trusted skincare brands
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative pb-14 pl-8 sm:pb-20 sm:pl-14">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] bg-sand shadow-soft">
                  <Image
                    src="/images/store-interior.webp"
                    alt="Inside the GOD Skincare & Pharmacy flagship — warm oak shelves, arched niches and soft daylight"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <Parallax speed={-24} className="absolute bottom-0 left-0 w-[46%] max-w-[15rem]">
                  <div className="arch-soft relative aspect-[4/5] overflow-hidden border-4 border-paper bg-pine shadow-soft">
                    <Image
                      src="/images/pharmacist-portrait.webp"
                      alt="A GOD Skincare & Pharmacy pharmacist holding an amber serum bottle"
                      fill
                      sizes="(min-width: 1024px) 18vw, 40vw"
                      className="object-cover"
                    />
                  </div>
                </Parallax>

                <div className="glass absolute bottom-6 right-0 max-w-[14rem] rounded-2xl px-4 py-3.5 shadow-card sm:bottom-10">
                  <p className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-moss">Our promise</p>
                  <p className="mt-1 font-display text-[1.3rem] leading-[1.1] text-forest">
                    Guidance first. Products second.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Parallax quote */}
      <section className="relative isolate flex min-h-[30rem] items-center overflow-hidden bg-forest py-24 text-cream sm:min-h-[34rem]">
        <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <Parallax speed={70} className="absolute inset-x-0 -inset-y-[14%]">
            <Image src="/images/skincare-ritual.webp" alt="" fill sizes="100vw" className="object-cover object-center" />
          </Parallax>
          <div className="absolute inset-0 bg-forest/78" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/40 to-forest/70" />
        </div>

        <div className="container-x relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <span className="eyebrow eyebrow-light justify-center">What we believe</span>
            <blockquote className="mt-7 font-display text-[clamp(2.3rem,5vw,4.6rem)] leading-[1.02] tracking-[-0.025em] text-cream">
              &ldquo;Skincare is healthcare. It deserves the same honesty, the same expertise, and the same care.&rdquo;
            </blockquote>
            <p className="mt-7 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-sage">
              The GOD Skincare &amp; Pharmacy team
            </p>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow="What we stand for"
            title={
              <>
                Four things we will <span className="italic text-moss">never compromise on.</span>
              </>
            }
            description="They are not slogans on a wall. They are the reasons people walk past bigger shops to visit us — and the reasons they come back."
          />

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Reveal key={value.title} delay={index * 80} className="h-full">
                  <article className="card-lift group flex h-full flex-col rounded-[2rem] border border-forest/10 bg-cream/55 p-7">
                    <span className="grid size-12 place-items-center rounded-2xl bg-forest text-cream transition-colors duration-500 group-hover:bg-clay">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-7 font-display text-[1.8rem] leading-[1.05] tracking-[-0.015em] text-forest">
                      {value.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/62">{value.copy}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* People */}
      <section className="pb-20 sm:pb-24">
        <div className="container-x">
          <Reveal>
            <div className="grid gap-10 overflow-hidden rounded-[2.5rem] bg-cream/70 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-14 lg:p-12">
              <div className="lg:col-span-5">
                <div className="relative mx-auto aspect-[4/5] max-w-[22rem] overflow-hidden rounded-[2rem] bg-sand shadow-soft lg:mx-0">
                  <Image
                    src="/images/pharmacist-portrait.webp"
                    alt="A smiling pharmacist at GOD Skincare & Pharmacy"
                    fill
                    sizes="(min-width: 1024px) 34vw, 80vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-7">
                <span className="eyebrow">Behind the counter</span>
                <h2 className="mt-5 font-display text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[0.96] tracking-[-0.026em] text-forest">
                  The people you will actually <span className="italic text-moss">talk to.</span>
                </h2>
                <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                  Our team is made up of pharmacists and skincare advisors who have chosen this work because they like
                  helping people feel comfortable in their own skin. They will not rush you, upsell you, or make you
                  feel silly for asking.
                </p>

                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {[
                    "Registered pharmacists at every branch",
                    "Trained on the brands we stock",
                    "Prescription counselling in plain language",
                    "Free follow-up questions, any time",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-forest/80">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-forest text-cream">
                        <Sparkles className="size-2.5" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/#consultation" className="btn btn-primary">
                    Book a free consultation
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link href="/branches" className="btn btn-outline">
                    Meet us at a branch
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
