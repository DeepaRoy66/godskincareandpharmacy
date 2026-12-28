import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { FaqSection } from "@/components/home/faq-section";
import { branchDirectionsUrl, branchTelHref } from "@/components/branches/branch-card";
import { Reveal } from "@/components/ui/reveal";
import { siteConfig } from "@/lib/site";
import { branchService } from "@/server/container";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Questions about a product, an order or your skin routine? Contact GOD Skincare & Pharmacy in Janakpur, Bardibas or Kathmandu — or send us a message online.",
};

export default function ContactPage() {
  const branches = branchService.list();

  return (
    <>
      <section className="relative overflow-hidden border-b border-forest/8 bg-cream/65 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div
          className="pointer-events-none absolute -left-20 top-0 size-[26rem] rounded-full bg-mist/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-forest">Contact</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <Reveal>
              <span className="eyebrow">We&apos;re listening</span>
              <h1 className="mt-5 font-display text-[clamp(3.1rem,6.6vw,6rem)] leading-[0.9] tracking-[-0.032em] text-forest">
                Talk to a <span className="italic text-moss">real person.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                No bots, no ticket numbers. Call or visit any of our three branches, or send a message below and our
                pharmacy team will get back to you.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              <span className="eyebrow">Reach us directly</span>
              <h2 className="mt-5 font-display text-[clamp(2.3rem,4vw,3.3rem)] leading-[0.98] tracking-[-0.025em] text-forest">
                Three branches, <span className="italic text-moss">one call away.</span>
              </h2>
            </Reveal>

            <div className="mt-7 space-y-4">
              {branches.map((branch, index) => (
                <Reveal key={branch.id} delay={index * 80}>
                  <article className="rounded-[1.75rem] border border-forest/10 bg-cream/55 p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-[1.9rem] leading-none tracking-[-0.015em] text-forest">
                        {branch.city}
                      </h3>
                      {branch.isFlagship ? (
                        <span className="rounded-full bg-forest px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-cream">
                          Flagship
                        </span>
                      ) : null}
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm text-ink/68">
                      <li className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                        <span>{branch.address}</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Phone className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                        <a href={branchTelHref(branch)} className="font-semibold text-forest transition hover:text-clay">
                          {branch.phone}
                        </a>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Mail className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                        <a href={`mailto:${branch.email}`} className="transition hover:text-forest">
                          {branch.email}
                        </a>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <Clock className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                        <span>
                          {branch.hoursWeekday}
                          <br />
                          {branch.hoursSaturday}
                        </span>
                      </li>
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[0.12em]">
                      <a
                        href={branchDirectionsUrl(branch)}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="text-forest underline decoration-forest/25 underline-offset-4 transition hover:text-clay"
                      >
                        Get directions
                      </a>
                      <Link href={`/branches#${branch.slug}`} className="text-forest/60 transition hover:text-forest">
                        Branch details
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={240} className="mt-5">
              <div className="flex flex-col gap-3 rounded-[1.75rem] bg-forest p-6 text-cream sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-sage">General enquiries</p>
                  <a href={`mailto:${siteConfig.email}`} className="mt-1.5 block font-display text-[1.5rem] leading-tight hover:text-gold">
                    {siteConfig.email}
                  </a>
                </div>
                <a href={siteConfig.phoneHref} className="btn btn-light btn-sm shrink-0">
                  <Phone className="size-3.5" aria-hidden="true" />
                  Call us
                </a>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="rounded-[2rem] border border-forest/10 bg-white/65 p-6 shadow-card sm:p-8 lg:p-10">
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <FaqSection />
    </>
  );
}
