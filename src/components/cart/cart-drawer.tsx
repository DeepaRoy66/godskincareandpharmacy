"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Store,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import type { BranchOption } from "@/features/branches/branch.types";
import type { Fulfillment, OrderConfirmation } from "@/features/orders/order.types";
import { apiClient, fieldErrorsFrom, getErrorMessage } from "@/lib/api-client";
import { formatNpr } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useCart } from "./cart-provider";

type Step = "bag" | "details" | "success";

export function CartDrawer({ branches }: { branches: BranchOption[] }) {
  const { items, count, subtotal, isOpen, closeCart, updateQuantity, removeItem, clearCart } = useCart();
  const pathname = usePathname();

  const [step, setStep] = useState<Step>("bag");
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [branchId, setBranchId] = useState<string>(branches[0] ? String(branches[0].id) : "");
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  // Close the bag when navigating to another page.
  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  // Lock body scroll while open and restore focus.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
      if (event.key === "Tab" && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeCart]);

  // Reset transient state once the drawer has closed.
  useEffect(() => {
    if (isOpen) return;
    setStep("bag");
    setFormError(null);
    setErrors({});
    setSubmitting(false);
  }, [isOpen]);

  useEffect(() => {
    if (step === "details" && items.length === 0) setStep("bag");
  }, [items.length, step]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setErrors({});

    try {
      const result = await apiClient.post<{ order: OrderConfirmation }>("/api/orders", {
        customerName,
        phone,
        branchId: Number(branchId),
        fulfillment,
        note: note.trim() || undefined,
        items: items.map((item) => ({ productId: item.id, quantity: item.quantity })),
      });

      setConfirmation(result.order);
      setStep("success");
      clearCart();
      setNote("");
    } catch (error) {
      setFormError(getErrorMessage(error));
      setErrors(fieldErrorsFrom(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={cn("fixed inset-0 z-[100]", isOpen ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="Close shopping bag"
        onClick={closeCart}
        className={cn(
          "absolute inset-0 bg-forest/55 backdrop-blur-sm transition-opacity duration-400",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Panel */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className={cn(
          "absolute right-0 top-0 flex h-dvh w-full max-w-[30rem] flex-col bg-paper shadow-[-30px_0_80px_-30px_rgba(11,42,33,0.5)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
          <div className="flex items-center gap-3">
            <h2 id="cart-title" className="font-display text-[2rem] leading-none tracking-[-0.02em] text-forest">
              {step === "success" ? "Request sent" : "Your bag"}
            </h2>
            {step !== "success" ? (
              <span className="rounded-full bg-forest px-2.5 py-1 text-[0.68rem] font-bold text-cream">{count}</span>
            ) : null}
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="grid size-10 place-items-center rounded-full border border-forest/12 text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
          >
            <X className="size-[1.1rem]" aria-hidden="true" />
          </button>
        </div>

        {/* BAG STEP */}
        {step === "bag" ? (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <span className="grid size-20 place-items-center rounded-full bg-mist text-forest">
                    <ShoppingBag className="size-8" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-3xl text-forest">Your bag is feeling light.</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/60">
                    Start with a pharmacist-loved essential — your skin will thank you for the basics first.
                  </p>
                  <Link href="/shop" onClick={closeCart} className="btn btn-primary mt-7">
                    Explore the shelf
                    <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.id}
                      className="flex gap-4 rounded-3xl border border-forest/10 bg-white/60 p-3.5"
                    >
                      <Link
                        href={`/shop/${item.slug}`}
                        onClick={closeCart}
                        className="relative h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-sand"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-[0.62rem] font-bold uppercase tracking-[0.18em] text-moss">
                              {item.brandName}
                            </p>
                            <Link
                              href={`/shop/${item.slug}`}
                              onClick={closeCart}
                              className="mt-1 block font-display text-[1.2rem] leading-tight text-forest hover:text-moss"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-ink/50">{item.size}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="grid size-8 shrink-0 place-items-center rounded-full text-ink/40 transition hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                          <div className="inline-flex items-center rounded-full border border-forest/15 bg-paper">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="grid size-8 place-items-center rounded-full text-forest transition hover:bg-mist"
                            >
                              <Minus className="size-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center text-sm font-bold text-forest">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              disabled={item.quantity >= Math.min(item.stock, 10)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="grid size-8 place-items-center rounded-full text-forest transition hover:bg-mist disabled:opacity-30"
                            >
                              <Plus className="size-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="text-sm font-bold text-forest">{formatNpr(item.price * item.quantity)}</p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {items.length > 0 ? (
                <div className="mt-5 flex gap-3 rounded-2xl bg-mist/70 p-4 text-xs leading-relaxed text-forest/80">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden="true" />
                  <p>
                    This is an <strong className="font-bold">order request</strong>, not an online payment. A pharmacist
                    calls you to confirm stock, delivery and payment (cash, eSewa or Khalti).
                  </p>
                </div>
              ) : null}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-forest/10 bg-paper px-6 pb-6 pt-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-ink/60">Subtotal</span>
                  <span className="font-display text-[2rem] leading-none text-forest">{formatNpr(subtotal)}</span>
                </div>
                <p className="mt-2 text-xs text-ink/50">
                  Delivery is free within city limits on orders above NPR 2,500 — otherwise confirmed on call.
                </p>
                <button type="button" onClick={() => setStep("details")} className="btn btn-primary mt-5 w-full">
                  Continue to details
                  <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
                </button>
              </div>
            ) : null}
          </>
        ) : null}

        {/* DETAILS STEP */}
        {step === "details" ? (
          <form onSubmit={handleSubmit} noValidate className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              <button
                type="button"
                onClick={() => {
                  setStep("bag");
                  setFormError(null);
                  setErrors({});
                }}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-moss transition hover:text-forest"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Back to bag
              </button>

              <h3 className="mt-5 font-display text-[2rem] leading-tight text-forest">Where should we send it?</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">
                Tell us how to reach you. Our pharmacist will call to confirm availability and the next steps.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="order-name" className="field-label">
                    Full name
                  </label>
                  <input
                    id="order-name"
                    name="customerName"
                    autoComplete="name"
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="e.g. Anusha Karki"
                    className="field"
                    aria-invalid={Boolean(errors.customerName)}
                    required
                  />
                  {errors.customerName ? <p className="field-error">{errors.customerName}</p> : null}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="order-phone" className="field-label">
                    Mobile number
                  </label>
                  <input
                    id="order-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="98XXXXXXXX"
                    className="field"
                    aria-invalid={Boolean(errors.phone)}
                    required
                  />
                  {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="order-branch" className="field-label">
                    Preferred branch
                  </label>
                  <select
                    id="order-branch"
                    name="branchId"
                    value={branchId}
                    onChange={(event) => setBranchId(event.target.value)}
                    className="field"
                    aria-invalid={Boolean(errors.branchId)}
                    required
                  >
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                  {errors.branchId ? <p className="field-error">{errors.branchId}</p> : null}
                </div>

                <fieldset className="sm:col-span-2">
                  <legend className="field-label">How would you like to receive it?</legend>
                  <div className="grid grid-cols-2 gap-3">
                    {(
                      [
                        { value: "pickup", label: "Store pickup", hint: "Ready in ~1 hour", icon: Store },
                        { value: "delivery", label: "Home delivery", hint: "Within city limits", icon: Truck },
                      ] as const
                    ).map((option) => {
                      const Icon = option.icon;
                      const active = fulfillment === option.value;
                      return (
                        <label
                          key={option.value}
                          className={cn(
                            "flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition",
                            active
                              ? "border-forest bg-mist/70 shadow-[inset_0_0_0_1px_var(--color-forest)]"
                              : "border-forest/12 bg-white/50 hover:border-forest/30",
                          )}
                        >
                          <input
                            type="radio"
                            name="fulfillment"
                            value={option.value}
                            checked={active}
                            onChange={() => setFulfillment(option.value)}
                            className="sr-only"
                          />
                          <Icon className="mt-0.5 size-4 shrink-0 text-forest" aria-hidden="true" />
                          <span>
                            <span className="block text-sm font-bold text-forest">{option.label}</span>
                            <span className="mt-0.5 block text-[0.7rem] text-ink/55">{option.hint}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="sm:col-span-2">
                  <label htmlFor="order-note" className="field-label">
                    Note for the pharmacist <span className="normal-case tracking-normal opacity-60">(optional)</span>
                  </label>
                  <textarea
                    id="order-note"
                    name="note"
                    rows={3}
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Delivery landmark, skin concern, or a product question…"
                    className="field resize-none"
                    aria-invalid={Boolean(errors.note)}
                  />
                  {errors.note ? <p className="field-error">{errors.note}</p> : null}
                </div>
              </div>

              {formError ? (
                <p
                  role="alert"
                  className="mt-4 rounded-2xl border border-red-900/15 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
                >
                  {formError}
                </p>
              ) : null}
              {errors.items ? (
                <p role="alert" className="mt-3 text-sm font-semibold text-red-800">
                  {errors.items}
                </p>
              ) : null}
            </div>

            <div className="border-t border-forest/10 bg-paper px-6 pb-6 pt-5">
              <div className="mb-4 flex items-baseline justify-between">
                <span className="text-sm font-semibold text-ink/60">
                  {count} {count === 1 ? "item" : "items"} · total
                </span>
                <span className="font-display text-[2rem] leading-none text-forest">{formatNpr(subtotal)}</span>
              </div>
              <button type="submit" disabled={submitting} className="btn btn-primary w-full">
                {submitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Sending request…
                  </>
                ) : (
                  <>
                    Send order request
                    <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-[0.7rem] leading-relaxed text-ink/50">
                No payment is taken online. Prices include applicable taxes.
              </p>
            </div>
          </form>
        ) : null}

        {/* SUCCESS STEP */}
        {step === "success" && confirmation ? (
          <div className="flex flex-1 flex-col items-center justify-center px-7 py-10 text-center">
            <span className="grid size-20 place-items-center rounded-full bg-mist text-forest">
              <CheckCircle2 className="size-9" strokeWidth={1.6} aria-hidden="true" />
            </span>
            <p className="eyebrow mt-7">Order request received</p>
            <h3 className="mt-4 font-display text-[2.5rem] leading-[1.02] text-forest">
              Thank you, {customerName.split(" ")[0] || "friend"}.
            </h3>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/65">
              Your request is with our <strong className="font-semibold text-forest">{confirmation.branchName}</strong>{" "}
              team. A pharmacist will call you within 30 minutes during store hours to confirm stock,{" "}
              {confirmation.fulfillment === "delivery" ? "delivery address and timing" : "pickup time"} and payment.
            </p>

            <dl className="mt-7 w-full max-w-sm space-y-3 rounded-3xl border border-forest/10 bg-white/70 p-5 text-left">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Reference</dt>
                <dd className="font-mono text-sm font-bold tracking-wide text-forest">{confirmation.reference}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Items</dt>
                <dd className="text-sm font-semibold text-forest">{confirmation.itemCount}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">Estimated total</dt>
                <dd className="text-sm font-bold text-forest">{formatNpr(confirmation.total)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                closeCart();
                setCustomerName("");
                setPhone("");
                setNote("");
                setConfirmation(null);
              }}
              className="btn btn-primary mt-8 w-full max-w-sm"
            >
              Continue shopping
              <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
            </button>
            <p className="mt-4 text-[0.7rem] text-ink/45">Keep your reference handy when we call.</p>
          </div>
        ) : null}
      </aside>
    </div>
  );
}
