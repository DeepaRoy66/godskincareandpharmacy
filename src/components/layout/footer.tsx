import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { Logo } from "@/components/ui/logo";
import { mainNav, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-24 overflow-hidden rounded-t-[2.5rem] bg-forest text-cream">
      <div className="line-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="text-stroke-cream pointer-events-none absolute -bottom-[6vw] left-1/2 -translate-x-1/2 select-none font-display text-[28vw] leading-none opacity-30"
        aria-hidden="true"
      >
        GOD
      </div>

      <div className="container-x relative pb-10 pt-16 sm:pt-20">
        {/* Newsletter */}
        <div className="grid gap-8 border-b border-cream/12 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <span className="eyebrow eyebrow-light">The GOD circle</span>
            <h2 className="mt-5 font-display text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.95] tracking-[-0.025em]">
              Skin notes, <span className="italic text-sage">not noise.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/60">
              Honest routines, ingredient explainers and first word on restocks — written by our pharmacists, sent
              once a month.
            </p>
          </div>
          <div className="lg:col-span-6">
            <NewsletterForm />
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/60">
              A pharmacist-led skincare pharmacy born in Janakpur — bringing authentic, dermatologist-loved brands and
              real guidance to Bardibas and Kathmandu.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cream/18 px-3.5 py-1.5 text-xs font-semibold text-cream/80 transition hover:border-sage hover:bg-sage hover:text-forest"
                >
                  {social.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-sage">Explore</h3>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-cream/70 transition hover:text-cream">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="text-sm text-cream/40 transition hover:text-cream">
                  Staff dashboard
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-sage">Our branches</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <p className="font-semibold text-cream">Janakpur — Flagship</p>
                <p className="mt-1 text-cream/55">Janaki Chowk, Janakpur 45600</p>
              </li>
              <li>
                <p className="font-semibold text-cream">Bardibas</p>
                <p className="mt-1 text-cream/55">Bardibas Chowk, Mahottari 45700</p>
              </li>
              <li>
                <p className="font-semibold text-cream">Kathmandu</p>
                <p className="mt-1 text-cream/55">New Baneshwor, Kathmandu 44600</p>
              </li>
            </ul>
            <Link href="/branches" className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-sage transition hover:text-cream">
              <MapPin className="size-3.5" aria-hidden="true" />
              Get directions
            </Link>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-sage">Talk to a pharmacist</h3>
            <ul className="mt-5 space-y-4 text-sm text-cream/70">
              <li>
                <a href={siteConfig.phoneHref} className="flex items-start gap-3 transition hover:text-cream">
                  <Phone className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex items-start gap-3 transition hover:text-cream">
                  <Mail className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-sage" aria-hidden="true" />
                <span>
                  Sun – Fri · 8:00 AM – 8:30 PM
                  <br />
                  Saturday · 9:00 AM – 6:00 PM
                </span>
              </li>
            </ul>
            <Link href="/#consultation" className="btn btn-light btn-sm mt-6">
              Book a consultation
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-cream/12 pt-7 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>Prices in NPR</span>
            <span className="hidden size-1 rounded-full bg-cream/25 sm:block" aria-hidden="true" />
            <span>Cash · eSewa · Khalti · Fonepay</span>
            <span className="hidden size-1 rounded-full bg-cream/25 sm:block" aria-hidden="true" />
            <span>Made with care in Janakpur, Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
