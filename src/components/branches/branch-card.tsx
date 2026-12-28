import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import type { Branch } from "@/features/branches/branch.types";
import { cn } from "@/lib/utils";

interface BranchCardProps {
  branch: Branch;
  className?: string;
  featured?: boolean;
}

export function branchDirectionsUrl(branch: Branch): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.mapQuery)}`;
}

export function branchTelHref(branch: Branch): string {
  return `tel:${branch.phone.replace(/[^\d+]/g, "")}`;
}

export function BranchCard({ branch, className, featured = false }: BranchCardProps) {
  return (
    <article
      id={branch.slug}
      className={cn(
        "card-lift group flex scroll-mt-28 flex-col overflow-hidden rounded-[2rem] border border-forest/10 bg-paper shadow-card",
        className,
      )}
    >
      <div className="relative aspect-[16/11] overflow-hidden bg-sand">
        <Image
          src={branch.image}
          alt={`${branch.name} storefront in ${branch.city}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/15 to-transparent" aria-hidden="true" />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {branch.isFlagship ? (
            <span className="rounded-full bg-cream px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest">
              Flagship
            </span>
          ) : null}
          <span className="rounded-full border border-cream/25 bg-forest/40 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">
            {branch.province}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
          <div>
            <p className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-sage">GOD Skincare &amp; Pharmacy</p>
            <h3 className="mt-1 font-display text-[2.5rem] leading-none tracking-[-0.02em] text-cream">{branch.city}</h3>
          </div>
          <span
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full border border-cream/30 text-cream transition-all duration-500 group-hover:border-cream group-hover:bg-cream group-hover:text-forest",
              featured && "bg-cream text-forest",
            )}
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold leading-relaxed text-moss">{branch.tagline}</p>

        <ul className="mt-5 space-y-3 text-sm text-ink/65">
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
            <span>{branch.address}</span>
          </li>
          <li className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
            <span>
              {branch.hoursWeekday}
              <br />
              {branch.hoursSaturday}
            </span>
          </li>
          <li className="flex items-start gap-3">
            <Phone className="mt-0.5 size-4 shrink-0 text-clay" aria-hidden="true" />
            <a href={branchTelHref(branch)} className="font-semibold text-forest transition hover:text-clay">
              {branch.phone}
            </a>
          </li>
        </ul>

        <div className="mt-auto flex items-center gap-3 pt-7">
          <a
            href={branchDirectionsUrl(branch)}
            target="_blank"
            rel="noreferrer noopener"
            className="btn btn-primary btn-sm flex-1"
          >
            Get directions
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <Link href="/branches" className="btn btn-outline btn-sm">
            Visit info
          </Link>
        </div>
      </div>
    </article>
  );
}
