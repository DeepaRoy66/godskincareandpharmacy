"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useCart } from "@/components/cart/cart-provider";
import { Stars } from "@/components/ui/stars";
import type { ProductSummary } from "@/features/products/product.types";
import { discountPercent, formatNpr } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: ProductSummary;
  className?: string;
  priority?: boolean;
}

export function ProductCard({ product, className, priority = false }: ProductCardProps) {
  const { addItem } = useCart();
  const discount = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="relative aspect-[5/6] overflow-hidden rounded-[1.75rem] bg-sand">
        <Link
          href={`/shop/${product.slug}`}
          aria-label={`View ${product.name} by ${product.brandName}`}
          className="absolute inset-0 z-10"
        >
          <Image
            src={product.image}
            alt={`${product.brandName} ${product.name}`}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
          />
          <span
            className="absolute inset-0 bg-gradient-to-t from-forest/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            aria-hidden="true"
          />
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-col items-start gap-1.5">
          {discount ? (
            <span className="rounded-full bg-clay px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-white">
              {discount}% off
            </span>
          ) : null}
          {product.isBestseller ? (
            <span className="rounded-full bg-forest/90 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-cream backdrop-blur">
              Bestseller
            </span>
          ) : null}
          {soldOut ? (
            <span className="rounded-full bg-paper/90 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.1em] text-forest backdrop-blur">
              Sold out
            </span>
          ) : null}
        </div>

        {/* Quick add */}
        <button
          type="button"
          onClick={() =>
            addItem({
              id: product.id,
              slug: product.slug,
              name: product.name,
              brandName: product.brandName,
              price: product.price,
              image: product.image,
              size: product.size,
              stock: product.stock,
            })
          }
          disabled={soldOut}
          aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to bag`}
          className="absolute bottom-3 right-3 z-20 grid size-11 place-items-center rounded-full bg-forest text-cream shadow-[0_12px_24px_-10px_rgba(11,42,33,0.7)] transition-all duration-300 hover:scale-105 hover:bg-clay active:scale-95 disabled:cursor-not-allowed disabled:bg-ink/30 sm:translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100"
        >
          <Plus className="size-[1.15rem]" strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[0.62rem] font-bold uppercase tracking-[0.18em] text-moss">
            {product.brandName}
          </span>
          <Stars rating={product.rating} size={11} />
        </div>

        <h3 className="mt-1.5 font-display text-[1.32rem] leading-[1.12] tracking-[-0.01em] text-forest">
          <Link href={`/shop/${product.slug}`} className="transition-colors hover:text-moss">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1.5 text-[0.72rem] text-ink/48">
          {product.size} · {product.categoryName}
        </p>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-[0.95rem] font-bold text-forest">{formatNpr(product.price)}</span>
          {product.compareAtPrice ? (
            <span className="text-xs text-ink/38 line-through">{formatNpr(product.compareAtPrice)}</span>
          ) : null}
          {product.stock > 0 && product.stock <= 5 ? (
            <span className="ml-auto text-[0.65rem] font-bold uppercase tracking-[0.08em] text-clay">
              Only {product.stock} left
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
