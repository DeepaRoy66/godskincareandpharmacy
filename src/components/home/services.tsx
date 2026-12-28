import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Bike, Pill, Stethoscope } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

const services = [
  {
    number: "01",
    icon: Stethoscope,
    title: "Skin consultations",
    copy: "A focused 15-minute sit-down about your skin concerns, current routine and what is worth trying next. Free, with no obligation to buy.",
    cta: "Book a consultation",
    href: "/#consultation",
  },
  {
    number: "02",
    icon: Pill,
    title: "Prescription dispensing",
    copy: "Bring your dermatologist's prescription and our pharmacists will explain dosage, layering and side effects in plain language.",
    cta: "Ask a pharmacist",
    href: "/contact",
  },
  {
    number: "03",
    icon: BadgeCheck,
    title: "Authentic brand sourcing",
    copy: "Minimalist, The Derma Co., Cetaphil, Pilgrim, Fix Derma and more — sourced through authorised channels and batch-checked on arrival.",
    cta: "Explore brands",
    href: "/brands",
  },
  {
    number: "04",
    icon: Bike,
    title: "City home delivery",
    copy: "Can't make it in? Send an order request and we will confirm stock, delivery timing and payment over the phone — usually within the hour.",
    cta: "How ordering works",
    href: "/shop",
  },
];

export function Services() {
  return (
    <section className="bg-cream/65 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="What we do"
          title={
            <>
              Pharmacy care, <span className="italic text-moss">thoughtfully done.</span>
            </>
          }
          description="Four ways we make looking after your skin simpler — whether you walk in, call, or send an order request from your sofa."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.number} delay={index * 80} className="h-full">
                <article className="card-lift group flex h-full flex-col rounded-[2rem] border border-forest/10 bg-paper p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-mist text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-cream">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[0.68rem] font-bold tracking-[0.2em] text-ink/30">{service.number}</span>
                  </div>

                  <h3 className="mt-7 font-display text-[1.85rem] leading-[1.05] tracking-[-0.015em] text-forest">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/62">{service.copy}</p>

                  <Link
                    href={service.href}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest transition-colors hover:text-clay"
                  >
                    {service.cta}
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
