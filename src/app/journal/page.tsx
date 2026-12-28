import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Clock3 } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { formatDate } from "@/lib/format";
import { journalPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "The journal — honest skin notes",
  description:
    "Simple, pharmacist-written guides to skincare: routines that work, sunscreen in Nepal, and how to use niacinamide, salicylic acid and vitamin C without irritating your skin.",
};

export default function JournalPage() {
  const [featured, ...rest] = journalPosts;

  return (
    <>
      <section className="relative overflow-hidden border-b border-forest/8 bg-cream/65 pb-14 pt-8 sm:pb-16 sm:pt-10">
        <div
          className="pointer-events-none absolute -right-24 top-0 size-[28rem] rounded-full bg-mist/80 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-x relative">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="text-forest">Journal</span>
          </nav>

          <div className="mt-8 max-w-3xl">
            <Reveal>
              <span className="eyebrow">The journal</span>
              <h1 className="mt-5 font-display text-[clamp(3.1rem,6.6vw,6rem)] leading-[0.9] tracking-[-0.032em] text-forest">
                Honest skin notes, <span className="italic text-moss">no jargon.</span>
              </h1>
              <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
                Short guides written by our pharmacists for real routines in Nepal — what to use, how to layer it, and
                what you can happily skip.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="container-x">
          {/* Featured post */}
          {featured ? (
            <Reveal>
              <article className="group grid gap-8 overflow-hidden rounded-[2.5rem] border border-forest/10 bg-white/60 p-5 shadow-card sm:p-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-7">
                <Link
                  href={`/journal/${featured.slug}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand lg:col-span-7"
                  aria-label={`Read ${featured.title}`}
                >
                  <Image
                    src={featured.image}
                    alt={featured.imageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
                    Editor&apos;s pick · {featured.category}
                  </span>
                </Link>

                <div className="px-1 pb-2 lg:col-span-5 lg:px-2">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-ink/42">
                    <span>{formatDate(featured.date)}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="size-3.5" aria-hidden="true" />
                      {featured.readTime}
                    </span>
                  </p>
                  <h2 className="mt-4 font-display text-[clamp(2.2rem,3.6vw,3.3rem)] leading-[0.98] tracking-[-0.022em] text-forest">
                    <Link href={`/journal/${featured.slug}`} className="transition-colors hover:text-moss">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/64">{featured.excerpt}</p>
                  <Link href={`/journal/${featured.slug}`} className="btn btn-primary mt-7">
                    Read the note
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Remaining posts */}
          {rest.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {rest.map((post, index) => (
                <Reveal key={post.slug} delay={index * 90} className="h-full">
                  <article className="card-lift group flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-forest/10 bg-white/60 p-5 shadow-card sm:p-6">
                    <Link
                      href={`/journal/${post.slug}`}
                      className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-sand"
                      aria-label={`Read ${post.title}`}
                    >
                      <Image
                        src={post.image}
                        alt={post.imageAlt}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
                        {post.category}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
                      <p className="text-[0.68rem] font-bold uppercase tracking-[0.15em] text-ink/42">
                        {formatDate(post.date)} · {post.readTime}
                      </p>
                      <h2 className="mt-2.5 font-display text-[1.9rem] leading-[1.06] tracking-[-0.018em] text-forest">
                        <Link href={`/journal/${post.slug}`} className="transition-colors hover:text-moss">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/62">{post.excerpt}</p>
                      <Link
                        href={`/journal/${post.slug}`}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest transition-colors hover:text-clay"
                      >
                        Read the note
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : null}

          {/* CTA */}
          <Reveal className="mt-12">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[2.5rem] bg-forest p-8 text-cream sm:p-10 lg:flex-row lg:items-center">
              <div>
                <span className="eyebrow eyebrow-light">Reading is a good start</span>
                <h2 className="mt-4 max-w-2xl font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.025em]">
                  Want a routine built for <span className="italic text-sage">your skin?</span>
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-cream/62">
                  Sit down with a pharmacist at any of our three branches. Fifteen minutes, free, no pressure to buy.
                </p>
              </div>
              <Link href="/#consultation" className="btn btn-light btn-lg shrink-0">
                Book a consultation
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
