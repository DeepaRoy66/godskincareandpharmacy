import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { Stars } from "@/components/ui/stars";
import { AddToCart } from "@/components/shop/add-to-cart";
import { ProductCard } from "@/components/shop/product-card";
import type { ProductDetail } from "@/features/products/product.types";
import { branchService, productService } from "@/server/container";
import { discountPercent, formatNpr } from "@/lib/format";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const product = productService.getBySlug(slug);
    return {
      title: `${product.name} — ${product.brandName}`,
      description: product.description.slice(0, 160),
      openGraph: {
        title: `${product.name} by ${product.brandName} | GOD Skincare & Pharmacy`,
        description: product.description.slice(0, 160),
        images: [{ url: product.image, alt: `${product.brandName} ${product.name}` }],
      },
    };
  } catch {
    return { title: "Product not found" };
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  let product: ProductDetail;
  try {
    product = productService.getBySlug(slug);
  } catch {
    notFound();
  }

  const related = productService.listRelated(product);
  const branches = branchService.list();
  const discount = discountPercent(product.price, product.compareAtPrice);
  const inStock = product.stock > 0;

  const accordionItems = [
    { question: "How to use it", answer: product.howToUse },
    {
      question: "Key ingredients",
      answer: product.keyIngredients.join(" · "),
    },
    {
      question: `About ${product.brandName}`,
      answer: `${product.brandDescription} (${product.brandOrigin})`,
    },
    {
      question: "Authenticity & storage",
      answer:
        "Sourced through authorised distributors and batch-checked on arrival. Keep in a cool, dry place away from direct sunlight, and check the PAO symbol on the pack once opened.",
    },
  ];

  return (
    <>
      <div className="border-b border-forest/8 bg-cream/50">
        <div className="container-x flex flex-wrap items-center gap-1.5 py-4 text-xs font-semibold text-ink/45">
          <Link href="/" className="transition hover:text-forest">
            Home
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link href="/shop" className="transition hover:text-forest">
            Shop
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <Link href={`/shop?category=${product.categorySlug}`} className="transition hover:text-forest">
            {product.categoryName}
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="max-w-[14rem] truncate text-forest sm:max-w-none">{product.name}</span>
        </div>
      </div>

      <section className="py-10 sm:py-14">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Visual */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-sand shadow-card">
                <Image
                  src={product.image}
                  alt={`${product.brandName} ${product.name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute left-5 top-5 flex flex-col items-start gap-2">
                  {discount ? (
                    <span className="rounded-full bg-clay px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white">
                      Save {discount}%
                    </span>
                  ) : null}
                  {product.isBestseller ? (
                    <span className="rounded-full bg-forest/90 px-3.5 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-cream backdrop-blur">
                      Bestseller
                    </span>
                  ) : null}
                </div>
                <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full bg-paper/85 px-3.5 py-2 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-forest backdrop-blur">
                  <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
                  Pharmacist-approved
                </span>
              </div>
            </Reveal>

            <Reveal delay={100} className="mt-5">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, title: "100% authentic", copy: "Sealed & batch-checked" },
                  { icon: Store, title: "Free pickup", copy: `At ${branches.length} branches` },
                  { icon: Truck, title: "City delivery", copy: "Confirmed on call" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-3 rounded-2xl border border-forest/10 bg-white/60 p-4">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mist text-forest">
                        <Icon className="size-[1.1rem]" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-forest">{item.title}</span>
                        <span className="mt-0.5 block text-[0.7rem] text-ink/52">{item.copy}</span>
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={160} className="mt-5">
              <div className="rounded-[2rem] border border-forest/10 bg-cream/60 p-5 sm:p-6">
                <p className="text-[0.64rem] font-bold uppercase tracking-[0.18em] text-moss">Available at</p>
                <ul className="mt-4 space-y-3">
                  {branches.map((branch) => (
                    <li key={branch.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="inline-flex items-center gap-2.5 font-semibold text-forest">
                        <MapPin className="size-4 text-clay" aria-hidden="true" />
                        {branch.city}
                        {branch.isFlagship ? (
                          <span className="rounded-full bg-forest px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-cream">
                            Flagship
                          </span>
                        ) : null}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-ink/50">
                        <Clock className="size-3.5" aria-hidden="true" />
                        {branch.hoursWeekday.replace("Sun – Fri · ", "")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Details */}
          <div className="lg:col-span-6">
            <Reveal delay={60}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  href={`/brands#${product.brandSlug}`}
                  className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-moss transition hover:text-clay"
                >
                  {product.brandName}
                </Link>
                <span
                  className={
                    inStock
                      ? "inline-flex items-center gap-2 rounded-full bg-mist px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-forest"
                      : "inline-flex items-center gap-2 rounded-full bg-sand px-3 py-1.5 text-[0.66rem] font-bold uppercase tracking-[0.1em] text-ink/60"
                  }
                >
                  <span className={inStock ? "size-1.5 rounded-full bg-moss" : "size-1.5 rounded-full bg-ink/40"} aria-hidden="true" />
                  {inStock ? "In stock · ready to dispatch" : "Sold out · restocking soon"}
                </span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.7rem,4.8vw,4.3rem)] leading-[0.95] tracking-[-0.028em] text-forest">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Stars rating={product.rating} size={15} showValue reviewCount={product.reviewCount} />
                <span className="text-xs text-ink/40">·</span>
                <span className="text-xs font-semibold text-ink/55">{product.size}</span>
                <span className="text-xs text-ink/40">·</span>
                <span className="text-xs font-semibold text-ink/55">{product.categoryName}</span>
              </div>

              <div className="mt-6 flex flex-wrap items-end gap-x-3 gap-y-2 border-y border-forest/10 py-5">
                <span className="font-display text-[2.8rem] leading-none tracking-[-0.02em] text-forest">
                  {formatNpr(product.price)}
                </span>
                {product.compareAtPrice ? (
                  <>
                    <span className="pb-1 text-base text-ink/38 line-through">{formatNpr(product.compareAtPrice)}</span>
                    {discount ? (
                      <span className="mb-1.5 rounded-full bg-clay/12 px-2.5 py-1 text-[0.68rem] font-bold text-clay">
                        You save {formatNpr(product.compareAtPrice - product.price)}
                      </span>
                    ) : null}
                  </>
                ) : null}
                <span className="mb-1.5 ml-auto text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink/40">
                  Inclusive of all taxes
                </span>
              </div>

              <p className="mt-6 text-[0.98rem] leading-[1.8] text-ink/70">{product.description}</p>

              <div className="mt-6 rounded-2xl bg-cream/70 p-4">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-moss">Best for</p>
                <p className="mt-1.5 text-sm font-semibold text-forest">{product.skinConcern}</p>
              </div>

              <div className="mt-5">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-moss">Hero ingredients</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.keyIngredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="rounded-full border border-forest/12 bg-paper px-3.5 py-1.5 text-xs font-semibold text-forest/80"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </div>

              <AddToCart
                product={{
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  brandName: product.brandName,
                  price: product.price,
                  image: product.image,
                  size: product.size,
                  stock: product.stock,
                }}
              />

              <div className="mt-6 rounded-2xl border border-forest/10 bg-mist/50 p-4 text-xs leading-relaxed text-forest/80">
                <strong className="font-bold">How ordering works:</strong> add to bag and send an order request. No
                online payment is taken — a pharmacist calls you to confirm stock, pickup or delivery, and payment by
                cash, eSewa or Khalti.
              </div>

              <div className="mt-8">
                <Accordion items={accordionItems} defaultOpen={0} />
              </div>

              <div className="mt-7 flex flex-col gap-3 rounded-[2rem] bg-forest p-6 text-cream sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-sage">Not sure if it suits you?</p>
                  <p className="mt-1.5 font-display text-[1.6rem] leading-tight">Ask a pharmacist — it&apos;s free.</p>
                </div>
                <Link href="/contact" className="btn btn-light btn-sm shrink-0">
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  Ask a question
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink/48">
                <span className="inline-flex items-center gap-1.5">
                  <BadgeCheck className="size-3.5 text-moss" aria-hidden="true" />
                  Authentic or your money back
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-moss" aria-hidden="true" />
                  Batch &amp; expiry checked
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 ? (
        <section className="border-t border-forest/8 bg-cream/40 py-16 sm:py-20">
          <div className="container-x">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">Pairs well with</span>
                <h2 className="mt-4 font-display text-[clamp(2.3rem,4vw,3.6rem)] leading-[0.98] tracking-[-0.025em] text-forest">
                  Complete the <span className="italic text-moss">routine.</span>
                </h2>
              </div>
              <Link href={`/shop?category=${product.categorySlug}`} className="btn btn-outline btn-sm self-start sm:self-auto">
                More in {product.categoryName}
              </Link>
            </div>

            <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
