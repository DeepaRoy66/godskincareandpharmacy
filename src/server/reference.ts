import { randomBytes } from "node:crypto";

/**
 * Human-friendly, unguessable-enough reference shown to customers, e.g.
 * GOD-CON-7F3A9C. Prefixes: CON consultation, ORD order, MSG message.
 */
export function createReference(prefix: "CON" | "ORD" | "MSG"): string {
  return `GOD-${prefix}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/** Today's date (YYYY-MM-DD) in Nepal time, used for booking validation. */
export function todayInNepal(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kathmandu",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
