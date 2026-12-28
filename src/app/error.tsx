"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw, TriangleAlert } from "lucide-react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Surface the error for client-side observability without exposing it in the UI.
    console.error("Application error boundary:", error.message);
  }, [error]);

  return (
    <section className="container-x flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <span className="grid size-16 place-items-center rounded-full bg-clay/12 text-clay">
        <TriangleAlert className="size-7" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <span className="eyebrow mt-6 justify-center">Something went wrong</span>
      <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.026em] text-forest">
        We hit a small <span className="italic text-moss">snag.</span>
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/60">
        This page could not load properly. Try again — if it keeps happening, please call or message the pharmacy and
        we will help you straight away.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={reset} className="btn btn-primary">
          <RefreshCw className="size-4" aria-hidden="true" />
          Try again
        </button>
        <Link href="/" className="btn btn-outline">
          Back to home
        </Link>
      </div>
    </section>
  );
}
