import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream/60">
      <div
        className="pointer-events-none absolute -right-24 top-0 size-[30rem] rounded-full bg-mist/80 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-x relative flex min-h-[72vh] flex-col items-center justify-center py-20 text-center">
        <span className="eyebrow justify-center">Page not found</span>
        <p className="text-stroke-forest mt-4 select-none font-display text-[clamp(7rem,22vw,17rem)] leading-[0.8] tracking-[-0.04em]">
          404
        </p>
        <h1 className="mt-6 max-w-2xl font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.026em] text-forest">
          This shelf seems to be <span className="italic text-moss">empty.</span>
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/60">
          The page you are looking for may have moved, or the link was mistyped. Let&apos;s get you back to something
          useful.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to home
            <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
          </Link>
          <Link href="/shop" className="btn btn-outline">
            <Compass className="size-4" aria-hidden="true" />
            Browse the shelf
          </Link>
        </div>
      </div>
    </section>
  );
}
