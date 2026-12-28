"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Package,
  RefreshCw,
  ShoppingBag,
  Users,
} from "lucide-react";
import type { AdminSummary } from "@/features/admin/admin.service";
import { formatDateTime, formatNpr } from "@/lib/format";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "god-admin-key";

type TabId = "consultations" | "orders" | "messages";

function statusClass(status: string): string {
  switch (status) {
    case "new":
    case "pending":
      return "bg-clay/12 text-clay";
    case "confirmed":
    case "read":
      return "bg-mist text-moss";
    case "completed":
    case "resolved":
    case "ready":
      return "bg-forest text-cream";
    default:
      return "bg-ink/8 text-ink/50";
  }
}

export function AdminDashboard() {
  const [keyInput, setKeyInput] = useState("");
  const [adminKey, setAdminKey] = useState<string | null>(null);
  const [summary, setSummary] = useState<AdminSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<TabId>("consultations");
  const [checkingSession, setCheckingSession] = useState(true);

  const loadSummary = useCallback(async (key: string) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/summary", {
        headers: { "x-admin-key": key },
        cache: "no-store",
      });
      const body = (await response.json().catch(() => null)) as
        | { data?: AdminSummary; error?: { message?: string } }
        | null;

      if (!response.ok || !body?.data) {
        if (response.status === 401) {
          window.sessionStorage.removeItem(STORAGE_KEY);
          setAdminKey(null);
          setSummary(null);
          throw new Error("That admin key was not recognised. Please try again.");
        }
        throw new Error(body?.error?.message ?? "Could not load the dashboard. Please try again.");
      }

      setSummary(body.data);
      setAdminKey(key);
      window.sessionStorage.setItem(STORAGE_KEY, key);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load the dashboard.");
    } finally {
      setLoading(false);
      setCheckingSession(false);
    }
  }, []);

  // Restore an existing session key (tab-scoped) on first mount.
  useEffect(() => {
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      void loadSummary(stored);
    } else {
      setCheckingSession(false);
    }
  }, [loadSummary]);

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const key = keyInput.trim();
    if (!key) {
      setError("Enter the admin key to continue.");
      return;
    }
    void loadSummary(key);
  };

  const signOut = () => {
    window.sessionStorage.removeItem(STORAGE_KEY);
    setAdminKey(null);
    setSummary(null);
    setKeyInput("");
    setError(null);
  };

  if (checkingSession) {
    return (
      <div className="container-x flex min-h-[50vh] items-center justify-center py-20">
        <Loader2 className="size-6 animate-spin text-moss" aria-hidden="true" />
      </div>
    );
  }

  if (!adminKey || !summary) {
    return (
      <section className="container-x flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-md rounded-[2rem] border border-forest/10 bg-white/70 p-7 shadow-card sm:p-9">
          <span className="grid size-14 place-items-center rounded-2xl bg-forest text-cream">
            <Lock className="size-6" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6">Staff only</p>
          <h1 className="mt-4 font-display text-[2.6rem] leading-none tracking-[-0.02em] text-forest">
            Counter dashboard
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            Enter the admin key to view consultation requests, order requests and messages sent through the website.
          </p>

          <form onSubmit={handleLogin} className="mt-6" noValidate>
            <label htmlFor="admin-key" className="field-label">
              Admin key
            </label>
            <input
              id="admin-key"
              type="password"
              autoComplete="current-password"
              value={keyInput}
              onChange={(event) => {
                setKeyInput(event.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter your admin key"
              className="field"
              aria-invalid={Boolean(error)}
              required
            />
            {error ? (
              <p role="alert" className="field-error">
                {error}
              </p>
            ) : null}
            <button type="submit" disabled={loading} className="btn btn-primary mt-5 w-full">
              {loading ? (
                <>
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                  Checking…
                </>
              ) : (
                <>
                  Open dashboard
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </>
              )}
            </button>
          </form>
          <p className="mt-4 text-[0.7rem] leading-relaxed text-ink/45">
            The key is kept in this browser tab only and is sent as a request header — never stored in a cookie or in
            the page URL.
          </p>
        </div>
      </section>
    );
  }

  const { stats, consultations, orders, messages, generatedAt } = summary;

  const tabs: { id: TabId; label: string; count: number; icon: typeof CalendarDays }[] = [
    { id: "consultations", label: "Consultations", count: consultations.length, icon: CalendarDays },
    { id: "orders", label: "Order requests", count: orders.length, icon: ShoppingBag },
    { id: "messages", label: "Messages", count: messages.length, icon: Mail },
  ];

  const statCards = [
    { label: "Consultation requests", value: String(stats.consultations), icon: CalendarDays, hint: "All time" },
    { label: "Order requests", value: String(stats.orders), icon: ShoppingBag, hint: `${formatNpr(stats.orderRequestValue)} requested` },
    { label: "Contact messages", value: String(stats.messages), icon: Inbox, hint: "All time" },
    { label: "Newsletter subscribers", value: String(stats.subscribers), icon: Users, hint: "The GOD circle" },
  ];

  return (
    <section className="container-x py-10 sm:py-14">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow">Staff only · Live data</span>
          <h1 className="mt-4 font-display text-[clamp(2.6rem,5vw,4.2rem)] leading-[0.95] tracking-[-0.028em] text-forest">
            Counter <span className="italic text-moss">dashboard.</span>
          </h1>
          <p className="mt-3 text-sm text-ink/55">
            Updated {formatDateTime(generatedAt)} · {stats.products} products in the catalogue
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button type="button" onClick={() => void loadSummary(adminKey)} disabled={loading} className="btn btn-outline btn-sm">
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} aria-hidden="true" />
            Refresh
          </button>
          <button type="button" onClick={signOut} className="btn btn-primary btn-sm">
            <LogOut className="size-3.5" aria-hidden="true" />
            Sign out
          </button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-6 rounded-2xl border border-red-900/15 bg-red-50 px-4 py-3 text-sm font-medium text-red-900">
          {error}
        </p>
      ) : null}

      {/* Stats */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="rounded-[1.75rem] border border-forest/10 bg-white/65 p-5 shadow-card sm:p-6">
              <div className="flex items-center justify-between">
                <span className="grid size-10 place-items-center rounded-xl bg-mist text-forest">
                  <Icon className="size-[1.1rem]" strokeWidth={1.7} aria-hidden="true" />
                </span>
                <span className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ink/35">{card.hint}</span>
              </div>
              <p className="mt-5 font-display text-[2.8rem] leading-none tracking-[-0.02em] text-forest">{card.value}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink/48">{card.label}</p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="mt-9 flex flex-wrap gap-2">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              aria-pressed={active}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition",
                active
                  ? "border-forest bg-forest text-cream"
                  : "border-forest/12 text-forest/65 hover:border-forest/35 hover:text-forest",
              )}
            >
              <Icon className="size-3.5" aria-hidden="true" />
              {item.label}
              <span className={cn("rounded-full px-2 py-0.5 text-[0.65rem]", active ? "bg-cream/15" : "bg-forest/6")}>
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Panels */}
      <div className="mt-5 rounded-[2rem] border border-forest/10 bg-white/60 p-4 shadow-card sm:p-6">
        {tab === "consultations" ? (
          consultations.length === 0 ? (
            <EmptyState icon={CalendarDays} title="No consultation requests yet" copy="Bookings from the website will appear here the moment they are submitted." />
          ) : (
            <ul className="divide-y divide-forest/8">
              {consultations.map((item) => (
                <li key={item.id} className="grid gap-3 py-5 first:pt-1 last:pb-1 lg:grid-cols-12 lg:items-start lg:gap-4">
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-wide text-forest">{item.reference}</span>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em]", statusClass(item.status))}>
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.68rem] text-ink/40">{formatDateTime(item.createdAt)}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-sm font-bold text-forest">{item.name}</p>
                    <p className="mt-0.5 text-xs text-ink/55">{item.phone}</p>
                    {item.email ? <p className="mt-0.5 break-all text-xs text-ink/45">{item.email}</p> : null}
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-moss">{item.branchName}</p>
                    <p className="mt-1 text-sm font-semibold text-forest">{item.concern}</p>
                    {item.message ? <p className="mt-1 text-xs leading-relaxed text-ink/55">“{item.message}”</p> : null}
                  </div>
                  <div className="text-xs text-ink/55 lg:col-span-3 lg:text-right">
                    <p className="font-semibold text-forest">
                      {item.preferredDate ?? "Flexible date"}
                      {item.preferredTime ? ` · ${item.preferredTime}` : ""}
                    </p>
                    <p className="mt-1">Preferred slot</p>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : null}

        {tab === "orders" ? (
          orders.length === 0 ? (
            <EmptyState icon={ShoppingBag} title="No order requests yet" copy="When a customer sends their bag from the cart drawer, the request will show up here." />
          ) : (
            <ul className="divide-y divide-forest/8">
              {orders.map((order) => (
                <li key={order.id} className="grid gap-4 py-5 first:pt-1 last:pb-1 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-wide text-forest">{order.reference}</span>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em]", statusClass(order.status))}>
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.68rem] text-ink/40">{formatDateTime(order.createdAt)}</p>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-mist px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-forest">
                      <Package className="size-3" aria-hidden="true" />
                      {order.fulfillment === "delivery" ? "Home delivery" : "Store pickup"}
                    </p>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-sm font-bold text-forest">{order.customerName}</p>
                    <p className="mt-0.5 text-xs text-ink/55">{order.phone}</p>
                    <p className="mt-1 text-xs font-semibold text-moss">{order.branchName}</p>
                    {order.note ? <p className="mt-1 text-xs leading-relaxed text-ink/55">“{order.note}”</p> : null}
                  </div>
                  <div className="lg:col-span-4">
                    <ul className="space-y-1.5">
                      {order.items.map((item) => (
                        <li key={item.id} className="flex items-baseline justify-between gap-3 text-xs">
                          <span className="text-ink/65">
                            {item.productName} <span className="font-bold text-forest">× {item.quantity}</span>
                          </span>
                          <span className="shrink-0 font-semibold text-forest">{formatNpr(item.lineTotal)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-2 lg:text-right">
                    <p className="font-display text-[1.8rem] leading-none text-forest">{formatNpr(order.total)}</p>
                    <p className="mt-1 text-[0.65rem] text-ink/45">
                      {order.itemCount} {order.itemCount === 1 ? "item" : "items"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : null}

        {tab === "messages" ? (
          messages.length === 0 ? (
            <EmptyState icon={Mail} title="No messages yet" copy="Enquiries sent through the contact form will appear here." />
          ) : (
            <ul className="divide-y divide-forest/8">
              {messages.map((item) => (
                <li key={item.id} className="grid gap-3 py-5 first:pt-1 last:pb-1 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold tracking-wide text-forest">{item.reference}</span>
                      <span className={cn("rounded-full px-2.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-[0.1em]", statusClass(item.status))}>
                        {item.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.68rem] text-ink/40">{formatDateTime(item.createdAt)}</p>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-sm font-bold text-forest">{item.name}</p>
                    <p className="mt-0.5 break-all text-xs text-ink/55">{item.email}</p>
                    {item.phone ? <p className="mt-0.5 text-xs text-ink/45">{item.phone}</p> : null}
                  </div>
                  <div className="lg:col-span-6">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-moss">{item.subject}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{item.message}</p>
                  </div>
                </li>
              ))}
            </ul>
          )
        ) : null}
      </div>

      <p className="mt-4 text-xs text-ink/40">
        This dashboard is read-only. Follow up with customers by phone or email using the details shown.
      </p>
    </section>
  );
}

function EmptyState({
  icon: Icon,
  title,
  copy,
}: {
  icon: typeof CalendarDays;
  title: string;
  copy: string;
}) {
  return (
    <div className="flex flex-col items-center px-4 py-14 text-center">
      <span className="grid size-14 place-items-center rounded-full bg-mist text-forest">
        <Icon className="size-6" strokeWidth={1.6} aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-[1.8rem] leading-tight text-forest">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/55">{copy}</p>
    </div>
  );
}
