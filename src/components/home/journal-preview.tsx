import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatDate } from "@/lib/format";
import { journalPosts } from "@/lib/journal";

export function JournalPreview() {
  return (
    <section className="bg-cream/55 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          eyebrow="The journal"
          title={
            <>
              Skin notes from <span className="italic text-moss">the counter.</span>
            </>
          }
          description="Short, honest reads written by our pharmacists — no jargon, no miracle promises. Just what actually works."
          action={
            <Link href="/journal" className="btn btn-outline">
              All articles
              <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-11 grid gap-6 md:grid-cols-3">
          {journalPosts.map((post, index) => (
            <Reveal key={post.slug} delay={index * 90} className="h-full">
              <article className="card-lift group flex h-full flex-col">
                <Link
                  href={`/journal/${post.slug}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] bg-sand"
                  aria-label={`Read ${post.title}`}
                >
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest/40 via-transparent to-transparent" aria-hidden="true" />
                  <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur">
                    {post.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col px-1 pt-5">
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-ink/42">
                    {formatDate(post.date)} · {post.readTime}
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.7rem] leading-[1.1] tracking-[-0.015em] text-forest">
                    <Link href={`/journal/${post.slug}`} className="transition-colors hover:text-moss">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/62">{post.excerpt}</p>
                  <Link
                    href={`/journal/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-forest transition-colors hover:text-clay"
                  >
                    Read the note
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
