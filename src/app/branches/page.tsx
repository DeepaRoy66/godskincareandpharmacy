import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Store,
} from "lucide-react";
import { branchDirectionsUrl, branchTelHref } from "@/components/branches/branch-card";
import { Parallax } from "@/components/ui/parallax";
import { Reveal } from "@/components/ui/reveal";
import { branchService } from "@/server/container";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Branches in Janakpur, Bardibas & Kathmandu",
  description:
    "Visit GOD Skincare & Pharmacy in Janakpur (flagship), Bardibas or Kathmandu. Addresses, opening hours, phone numbers and directions for all three branches.",
};

const branchCopy: Record<string, { description: string; highlights: string[] }> = {
  janakpur: {
    description:
      "Our flagship and the reason GOD exists — a calm, light-filled space at Janaki Chowk where you can sit down, ask anything, and leave with a routine that fits your life.",
    highlights: ["Flagship skincare & pharmacy counter", "Private consultation space", "Full range of all five featured brands"],
  },
  bardibas: {
    description:
      "Easy to reach on the Janakpur road, our Bardibas branch brings the same authentic brands and pharmacist guidance to Mahottari — whether you need a prescription filled or a sunscreen you will actually wear.",
    highlights: ["Skincare essentials & prescription counter", "Pharmacist on the floor all day", "Convenient stop on the Janakpur road"],
  },
  kathmandu: {
    description:
      "Our expansion into the capital, in the heart of New Baneshwor. Same shelf, same prices, same standard of care — with a consultation room that works around busy city schedules.",
    highlights: ["Full skincare & pharmacy range", "Consultation room for one-to-one advice", "Central New Baneshwor location"],
  },
};

const coverage = [
  { value: "3", label: "Branches" },
  { value: "2", label: "Provinces" },
  { value: "6", label: "Days open every week" },
  { value: "1:1", label: "Free consultations" },
];

export default function BranchesPage() {
  const branches = branchService.list();

  return (
    <>
      <section className="relative overflow-hidden border-b border-forest/8 bg-cream/65 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div
          className="pointer-events-none absolute -right-20 top-0 size-[30rem] rounded-full bg-mist/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-forest">Branches</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="eyebrow">Janakpur · Bardibas · Kathmandu</span>
                <h1 className="mt-5 font-display text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.88] tracking-[-0.034em] text-forest">
                  Find your nearest <span className="italic text-moss">GOD.</span>
                </h1>
                <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                  Three doors, one promise: authentic products, honest advice and time to ask your questions. Walk in,
                  call ahead, or book a free consultation at the branch that suits you.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={120}>
                <div className="flex flex-wrap gap-2 lg:justify-end">
                  {branches.map((branch) => (
                    <a
                      key={branch.slug}
                      href={`#${branch.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-paper/70 px-4 py-2.5 text-xs font-bold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
                    >
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {branch.city}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={180} className="mt-10">
            <dl className="grid grid-cols-2 gap-6 border-t border-forest/12 pt-7 sm:grid-cols-4">
              {coverage.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <span className="block font-display text-[2.5rem] leading-none text-forest">{item.value}</span>
                    <span className="mt-1.5 block text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink/45">
                      {item.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <div className="container-x">
        {branches.map((branch, index) => {
          const copy = branchCopy[branch.slug] ?? { description: branch.tagline, highlights: [] };
          const reversed = index % 2 === 1;

          return (
            <section
              key={branch.id}
              id={branch.slug}
              className="grid scroll-mt-28 gap-10 border-b border-forest/8 py-14 last:border-b-0 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-14"
            >
              <div className={cn("lg:col-span-7", reversed && "lg:order-2")}>
                <Reveal>
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[2.5rem] bg-sand shadow-card">
                    <Parallax speed={24} className="absolute inset-x-0 -inset-y-[8%]">
                      <Image
                        src={branch.image}
                        alt={`${branch.name} storefront`}
                        fill
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="object-cover"
                      />
                    </Parallax>
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent" aria-hidden="true" />
                    <div className="absolute left-5 top-5 flex flex-wrap gap-2">
                      {branch.isFlagship ? (
                        <span className="rounded-full bg-cream px-3.5 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-forest">
                          Flagship branch
                        </span>
                      ) : null}
                      <span className="rounded-full border border-cream/25 bg-forest/40 px-3.5 py-1.5 text-[0.64rem] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">
                        {branch.province}
                      </span>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                      <p className="text-[0.64rem] font-bold uppercase tracking-[0.2em] text-sage">
                        GOD Skincare &amp; Pharmacy
                      </p>
                      <p className="mt-1 font-display text-[clamp(2.8rem,5vw,4.4rem)] leading-none tracking-[-0.025em] text-cream">
                        {branch.city}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div className={cn("lg:col-span-5", reversed && "lg:order-1")}>
                <Reveal delay={100}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[0.68rem] font-bold tracking-[0.2em] text-ink/35">
                      BRANCH {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-forest/12" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[0.12em] text-moss">
                      <Store className="size-3.5" aria-hidden="true" />
                      {branch.isFlagship ? "Open now" : "Open 6 days"}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-[clamp(2.7rem,4.4vw,4rem)] leading-[0.95] tracking-[-0.028em] text-forest">
                    {branch.city}
                  </h2>
                  <p className="mt-2 text-sm font-semibold text-clay">{branch.tagline}</p>
                  <p className="mt-4 text-[0.95rem] leading-[1.8] text-ink/65">{copy.description}</p>

                  {copy.highlights.length > 0 ? (
                    <ul className="mt-5 space-y-2.5">
                      {copy.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-2.5 text-sm text-ink/70">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mist text-forest">
                            <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                          </span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <dl className="mt-7 space-y-4 border-t border-forest/10 pt-6 text-sm">
                    <div className="flex items-start gap-3">
                      <dt className="sr-only">Address</dt>
                      <MapPin className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                      <dd className="text-ink/70">{branch.address}</dd>
                    </div>
                    <div className="flex items-start gap-3">
                      <dt className="sr-only">Opening hours</dt>
                      <Clock className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                      <dd className="text-ink/70">
                        {branch.hoursWeekday}
                        <br />
                        {branch.hoursSaturday}
                      </dd>
                    </div>
                    <div className="flex items-start gap-3">
                      <dt className="sr-only">Phone</dt>
                      <Phone className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                      <dd>
                        <a href={branchTelHref(branch)} className="font-semibold text-forest transition hover:text-clay">
                          {branch.phone}
                        </a>
                      </dd>
                    </div>
                    <div className="flex items-start gap-3">
                      <dt className="sr-only">Email</dt>
                      <Mail className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
                      <dd>
                        <a href={`mailto:${branch.email}`} className="text-ink/70 transition hover:text-forest">
                          {branch.email}
                        </a>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={branchDirectionsUrl(branch)}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="btn btn-primary flex-1"
                    >
                      Get directions
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                    <a href={branchTelHref(branch)} className="btn btn-outline flex-1">
                      <Phone className="size-4" aria-hidden="true" />
                      Call branch
                    </a>
                  </div>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-forest/10 bg-mist/50">
                    <iframe
                      title={`Map showing ${branch.name} in ${branch.city}`}
                      src={`https://www.google.com/maps?q=${encodeURIComponent(branch.mapQuery)}&output=embed`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-52 w-full border-0 grayscale-[35%] contrast-[1.05]"
                    />
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <section className="container-x pt-6">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-cream/75 p-8 sm:p-10 lg:flex-row lg:items-center">
            <div>
              <span className="eyebrow">Not near a branch?</span>
              <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.3rem)] leading-[0.98] tracking-[-0.025em] text-forest">
                We can still get your routine <span className="italic text-moss">to your door.</span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/62">
                Send an order request online and choose home delivery within city limits. A pharmacist will confirm
                stock, timing and payment on the phone before anything is dispatched.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <Link href="/shop" className="btn btn-primary">
                Start shopping
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Ask a question
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
