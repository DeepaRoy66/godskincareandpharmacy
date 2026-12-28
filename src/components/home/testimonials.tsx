import { Quote } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stars } from "@/components/ui/stars";
import { cn } from "@/lib/utils";

const testimonials = [
  {
    quote:
      "I walked in with a barrier wrecked by random Instagram routines. The pharmacist at Janakpur spent twenty minutes understanding my skin and wrote out a simple three-step routine. Six weeks later, my acne is finally calm.",
    name: "Anusha K.",
    meta: "Janakpur · Acne & barrier care",
    initials: "AK",
    dark: true,
  },
  {
    quote:
      "Genuine Cetaphil at a fair price, and they actually check the batch dates in front of you. My whole family shops here now — from my mother's moisturiser to my sunscreen.",
    name: "Rakesh S.",
    meta: "Bardibas · Family skincare",
    initials: "RS",
    dark: false,
  },
  {
    quote:
      "I used to order the same Minimalist serums from India without really knowing how to layer them. The Kathmandu team explained it properly, and the store feels like a calm little escape from the city.",
    name: "Prerana T.",
    meta: "Kathmandu · Pigmentation routine",
    initials: "PT",
    dark: false,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="From the counter"
          title={
            <>
              Kind words from <span className="italic text-moss">our people.</span>
            </>
          }
          description="Different cities, different skin concerns — the same relief at finally understanding what to use and why."
        />

        <div className="mt-11 grid gap-5 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 90} className="h-full">
              <figure
                className={cn(
                  "card-lift flex h-full flex-col rounded-[2rem] p-7 sm:p-8",
                  item.dark
                    ? "bg-forest text-cream shadow-soft"
                    : "border border-forest/10 bg-white/65 text-forest shadow-card",
                )}
              >
                <div className="flex items-center justify-between">
                  <Quote
                    className={cn("size-8", item.dark ? "text-gold" : "text-clay")}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <Stars rating={5} size={13} />
                </div>

                <blockquote
                  className={cn(
                    "mt-6 flex-1 font-display text-[1.45rem] leading-[1.32] tracking-[-0.01em] sm:text-[1.55rem]",
                    item.dark ? "text-cream/92" : "text-forest",
                  )}
                >
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <figcaption className="mt-8 flex items-center gap-3.5 border-t border-current/10 pt-5">
                  <span
                    className={cn(
                      "grid size-11 shrink-0 place-items-center rounded-full text-xs font-bold tracking-wide",
                      item.dark ? "bg-cream text-forest" : "bg-forest text-cream",
                    )}
                    aria-hidden="true"
                  >
                    {item.initials}
                  </span>
                  <span>
                    <span className={cn("block text-sm font-bold", item.dark ? "text-cream" : "text-forest")}>
                      {item.name}
                    </span>
                    <span className={cn("mt-0.5 block text-xs", item.dark ? "text-cream/55" : "text-ink/50")}>
                      {item.meta}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
