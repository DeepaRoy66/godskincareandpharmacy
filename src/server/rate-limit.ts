import { RateLimitError } from "@/server/errors";

interface Bucket {
  hits: number[];
}

declare global {
  var __godRateLimitBuckets: Map<string, Bucket> | undefined;
}

function buckets(): Map<string, Bucket> {
  if (!globalThis.__godRateLimitBuckets) globalThis.__godRateLimitBuckets = new Map();
  return globalThis.__godRateLimitBuckets;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() || "local";
}

/**
 * Fixed-window in-memory limiter — enough for a single-node deployment.
 * Swap for Redis/Upstash when running multiple instances.
 */
export function enforceRateLimit(key: string, limit: number, windowMs = 60_000): void {
  const now = Date.now();
  const store = buckets();

  // Opportunistic cleanup so the map cannot grow unbounded.
  if (store.size > 2000) {
    for (const [bucketKey, bucket] of store) {
      if (bucket.hits.every((hit) => now - hit > windowMs)) store.delete(bucketKey);
    }
  }

  const bucket = store.get(key) ?? { hits: [] };
  bucket.hits = bucket.hits.filter((hit) => now - hit < windowMs);

  if (bucket.hits.length >= limit) {
    store.set(key, bucket);
    throw new RateLimitError();
  }

  bucket.hits.push(now);
  store.set(key, bucket);
}
