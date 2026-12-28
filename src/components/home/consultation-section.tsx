import Image from "next/image";
import { Check } from "lucide-react";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import type { BranchOption } from "@/features/branches/branch.types";

const benefits = [
  "A routine you can actually follow",
  "Honest review of what you already own",
  "Guidance on actives, layering and SPF",
  "Zero pressure to buy anything",
];

export function ConsultationSection({ branches }: { branches: BranchOption[] }) {
  return (
    <section id="consultation" className="scroll-mt-28 py-20 sm:py-28">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-forest text-cream">
          <div className="line-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full bg-moss/50 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 -left-20 size-[24rem] rounded-full bg-clay/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
            {/* Left */}
            <div className="lg:col-span-5">
              <Reveal>
                <span className="eyebrow eyebrow-light">Free · No obligation</span>
                <h2 className="mt-5 font-display text-[clamp(2.7rem,4.6vw,4.4rem)] leading-[0.94] tracking-[-0.028em] text-cream">
                  A real conversation about <span className="italic text-sage">your skin.</span>
                </h2>
                <p className="mt-5 max-w-md text-[0.96rem] leading-relaxed text-cream/65">
                  Fifteen minutes, one-to-one, with a pharmacist who has seen it all. Bring your questions, your
                  current products, or just your frustration — we will help you build a routine that makes sense.
                </p>
              </Reveal>

              <Reveal delay={120} className="mt-8">
                <ul className="space-y-3">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-sm font-medium text-cream/80">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-sage text-forest">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={200} className="mt-9">
                <div className="relative mx-auto max-w-[21rem] lg:mx-0">
                  <Parallax speed={-22}>
                    <div className="arch relative aspect-[4/5] overflow-hidden bg-pine shadow-soft">
                      <Image
                        src="/images/pharmacist-portrait.webp"
                        alt="A smiling GOD Skincare & Pharmacy pharmacist holding an amber serum bottle"
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 90vw"
                        className="object-cover"
                      />
                    </div>
                  </Parallax>
                  <div className="glass-dark absolute -bottom-4 -right-2 rounded-2xl px-4 py-3 shadow-soft sm:-right-5">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-sage">Ask for</p>
                    <p className="mt-0.5 font-display text-xl leading-tight text-cream">Our pharmacist</p>
                    <p className="mt-1 text-[0.68rem] text-cream/55">15 min · Free at all branches</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: form card */}
            <div className="lg:col-span-7">
              <Reveal delay={140}>
                <div className="rounded-[2rem] bg-paper p-6 text-ink shadow-soft sm:p-8 lg:p-9">
                  <ConsultationForm branches={branches} />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
