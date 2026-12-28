import path from "node:path";
import { z } from "zod";
import { ConfigurationError } from "@/server/errors";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_PATH: z.string().min(1).optional(),
  ADMIN_API_KEY: z.string().min(8, "ADMIN_API_KEY must be at least 8 characters").optional(),
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

export type ServerEnv = z.infer<typeof envSchema>;

let cachedEnv: ServerEnv | null = null;

/** Centralised, validated environment access. Fails fast on invalid values. */
export function getEnv(): ServerEnv {
  if (cachedEnv) return cachedEnv;

  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    const summary = parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ");
    throw new ConfigurationError(`Invalid environment configuration — ${summary}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}

export function getDatabasePath(): string {
  const env = getEnv();
  const configured = env.DATABASE_PATH ?? "data/god-pharmacy.db";
  return path.isAbsolute(configured)
    ? configured
    : path.join(/* turbopackIgnore: true */ process.cwd(), configured);
}

/**
 * The admin key must be provided in production. A predictable local-only
 * fallback keeps `npm run dev` frictionless.
 */
export function getAdminKey(): string {
  const env = getEnv();
  if (env.ADMIN_API_KEY) return env.ADMIN_API_KEY;
  if (env.NODE_ENV !== "production") return "god-admin-dev";
  throw new ConfigurationError("ADMIN_API_KEY must be set in production.");
}
