import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronRight, Clock3, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { formatDate } from "@/lib/format";
import { getJournalPost, journalPosts } from "@/lib/journal";

interface JournalPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: JournalPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return { title: "Article not found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
  };
}

export default async function JournalPostPage({ params }: JournalPostPageProps) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const more = journalPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <article>
      <header className="border-b border-forest/8 bg-cream/55 pb-12 pt-8 sm:pb-14 sm:pt-10">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-ink/45">
            <Link href="/" className="transition hover:text-forest">
              Home
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <Link href="/journal" className="transition hover:text-forest">
              Journal
            </Link>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <span className="max-w-[16rem] truncate text-forest sm:max-w-xs">{post.title}</span>
          </nav>

          <div className="mx-auto mt-9 max-w-4xl">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.16em]">
                <span className="rounded-full bg-forest px-3.5 py-1.5 text-cream">{post.category}</span>
                <span className="text-ink/45">{formatDate(post.date)}</span>
                <span className="inline-flex items-center gap-1.5 text-ink/45">
                  <Clock3 className="size-3.5" aria-hidden="true" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="mt-6 font-display text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.94] tracking-[-0.03em] text-forest">
                {post.title}
              </h1>
              <p className="mt-6 max-w-2xl text-[1.05rem] leading-[1.75] text-ink/65">{post.intro}</p>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="container-x py-10 sm:py-14">
        <Reveal className="mx-auto max-w-5xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2.25rem] bg-sand shadow-card sm:rounded-[2.75rem]">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {post.sections.map((section, index) => (
              <Reveal key={section.heading} delay={index * 60} className="mb-10 last:mb-0">
                <h2 className="font-display text-[clamp(1.9rem,3vw,2.5rem)] leading-[1.08] tracking-[-0.02em] text-forest">
                  {section.heading}
                </h2>
                <div className="prose-god mt-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            ))}

            <Reveal className="mt-10">
              <div className="rounded-[2rem] bg-mist/70 p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 text-[0.64rem] font-bold uppercase tracking-[0.18em] text-moss">
                  <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
                  The takeaway
                </span>
                <p className="mt-3 font-display text-[1.7rem] leading-[1.25] tracking-[-0.01em] text-forest">
                  {post.takeaway}
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-8">
              <div className="flex flex-col gap-3 rounded-2xl border border-forest/10 bg-cream/50 p-5 text-xs leading-relaxed text-ink/55 sm:flex-row sm:items-center sm:justify-between">
                <p>
                  <strong className="font-semibold text-forest">A note on safety:</strong> this article is general
                  education, not a diagnosis. Patch-test new products and ask a pharmacist before mixing prescription
                  treatments with actives.
                </p>
                <Link href="/contact" className="btn btn-outline btn-sm shrink-0">
                  Ask a pharmacist
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <Reveal>
                <div className="rounded-[2rem] bg-forest p-7 text-cream">
                  <span className="eyebrow eyebrow-light">Free · 15 minutes</span>
                  <h2 className="mt-4 font-display text-[2rem] leading-[1.05] tracking-[-0.02em]">
                    Rather ask in person?
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-cream/62">
                    Bring this article (or your current products) to a GOD branch and we will help you turn it into a
                    routine that works for your skin.
                  </p>
                  <Link href="/#consultation" className="btn btn-light btn-sm mt-6 w-full">
                    Book a consultation
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>

              {more.length > 0 ? (
                <Reveal delay={100}>
                  <div className="rounded-[2rem] border border-forest/10 bg-white/60 p-6">
                    <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-moss">Keep reading</p>
                    <ul className="mt-4 space-y-4">
                      {more.map((item) => (
                        <li key={item.slug}>
                          <Link href={`/journal/${item.slug}`} className="group flex items-center gap-3.5">
                            <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-sand">
                              <Image
                                src={item.image}
                                alt={item.imageAlt}
                                fill
                                sizes="64px"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-[0.6rem] font-bold uppercase tracking-[0.14em] text-clay">
                                {item.category}
                              </span>
                              <span className="mt-1 block font-display text-[1.15rem] leading-[1.15] text-forest transition-colors group-hover:text-moss">
                                {item.title}
                              </span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
