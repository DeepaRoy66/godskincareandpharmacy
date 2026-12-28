"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart, type CartProductInput } from "@/components/cart/cart-provider";
import { formatNpr } from "@/lib/format";

export function AddToCart({ product }: { product: CartProductInput }) {
  const { addItem } = useCart();
  const maxQuantity = Math.min(product.stock, 10);
  const [quantity, setQuantity] = useState(1);
  const soldOut = product.stock <= 0;

  return (
    <div className="mt-7">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="inline-flex h-[3.35rem] shrink-0 items-center justify-between rounded-full border border-forest/15 bg-paper px-2 sm:w-40">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity <= 1 || soldOut}
            aria-label="Decrease quantity"
            className="grid size-10 place-items-center rounded-full text-forest transition hover:bg-mist disabled:opacity-30"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span className="min-w-8 text-center text-sm font-bold text-forest" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
            disabled={quantity >= maxQuantity || soldOut}
            aria-label="Increase quantity"
            className="grid size-10 place-items-center rounded-full text-forest transition hover:bg-mist disabled:opacity-30"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addItem(product, quantity)}
          disabled={soldOut}
          className="btn btn-primary btn-lg flex-1"
        >
          <ShoppingBag className="size-4" aria-hidden="true" />
          {soldOut ? "Currently sold out" : `Add to bag · ${formatNpr(product.price * quantity)}`}
        </button>
      </div>
      {!soldOut && product.stock <= 5 ? (
        <p className="mt-3 text-xs font-semibold text-clay">Only {product.stock} left at this price — reserve yours today.</p>
      ) : null}
      {soldOut ? (
        <p className="mt-3 text-xs font-semibold text-ink/55">
          This product is being restocked. Message us and we will let you know the moment it lands.
        </p>
      ) : null}
    </div>
  );
}
