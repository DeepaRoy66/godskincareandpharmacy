const nprFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Formats an integer amount in Nepalese Rupees, e.g. 1050 → "NPR 1,050". */
export function formatNpr(amount: number): string {
  return `NPR ${nprFormatter.format(Math.round(amount))}`;
}

export function discountPercent(price: number, compareAtPrice: number | null): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/** SQLite `datetime('now')` returns "YYYY-MM-DD HH:MM:SS" in UTC. */
export function parseSqliteDate(value: string): Date {
  if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)) {
    return new Date(`${value.replace(" ", "T")}Z`);
  }
  return new Date(value);
}

export function formatDate(value: string, options: Intl.DateTimeFormatOptions = {}): string {
  const date = parseSqliteDate(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kathmandu",
    ...options,
  }).format(date);
}

export function formatDateTime(value: string): string {
  const date = parseSqliteDate(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kathmandu",
  }).format(date);
}
