import { randomUUID } from "node:crypto";
import { AppError, ValidationError } from "@/server/errors";
import { createLogger, logger, type Logger } from "@/server/logger";
import { enforceRateLimit, getClientIp } from "@/server/rate-limit";

export interface RouteContext {
  requestId: string;
  logger: Logger;
}

export interface RouteOptions {
  rateLimit?: { limit: number; windowMs?: number; bucket: string };
}

function baseHeaders(requestId: string): HeadersInit {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "X-Request-Id": requestId,
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
  };
}

export function ok<T>(
  data: T,
  options: { status?: number; meta?: Record<string, unknown>; requestId?: string; headers?: HeadersInit } = {},
): Response {
  const requestId = options.requestId ?? randomUUID();
  return new Response(
    JSON.stringify({ data, ...(options.meta ? { meta: options.meta } : {}) }),
    {
      status: options.status ?? 200,
      headers: { ...baseHeaders(requestId), ...options.headers },
    },
  );
}

export function created<T>(data: T, requestId?: string): Response {
  return ok(data, { status: 201, requestId });
}

/** Parses a JSON body defensively (size cap, invalid JSON, empty body). */
export async function readJson(request: Request): Promise<unknown> {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(length) && length > 50_000) {
    throw new ValidationError([{ field: "body", message: "Request body is too large." }]);
  }

  const text = await request.text();
  if (text.length > 50_000) {
    throw new ValidationError([{ field: "body", message: "Request body is too large." }]);
  }
  if (!text.trim()) {
    throw new ValidationError([{ field: "body", message: "Request body is required." }]);
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new ValidationError([{ field: "body", message: "Request body must be valid JSON." }]);
  }
}

function errorResponse(error: unknown, requestId: string, log: Logger, request?: Request): Response {
  const method = request?.method ?? "UNKNOWN";
  const path = request ? new URL(request.url).pathname : "unknown";

  if (error instanceof AppError && error.isOperational) {
    log.warn("Request failed", { method, path, code: error.code, status: error.statusCode });
    return new Response(
      JSON.stringify({
        error: {
          code: error.code,
          message: error.message,
          ...(error.details ? { details: error.details } : {}),
          requestId,
        },
      }),
      { status: error.statusCode, headers: baseHeaders(requestId) },
    );
  }

  log.error("Unexpected error", {
    method,
    path,
    error: error instanceof Error ? error.message : String(error),
    stack: error instanceof Error ? error.stack : undefined,
  });

  return new Response(
    JSON.stringify({
      error: {
        code: "INTERNAL_ERROR",
        message: "Something went wrong on our side. Please try again in a moment.",
        requestId,
      },
    }),
    { status: 500, headers: baseHeaders(requestId) },
  );
}

/**
 * Wraps a route handler with request IDs, structured logging, rate limiting
 * and a single error boundary. Every API route goes through this.
 */
export async function withRoute(
  request: Request,
  handler: (context: RouteContext) => Promise<Response>,
  options: RouteOptions = {},
): Promise<Response> {
  const requestId = request.headers.get("x-request-id")?.slice(0, 64) || randomUUID();
  const log = createLogger({ service: "god-skincare-pharmacy", requestId });
  const startedAt = performance.now();

  try {
    if (options.rateLimit) {
      const { bucket, limit, windowMs = 60_000 } = options.rateLimit;
      enforceRateLimit(`${bucket}:${getClientIp(request)}`, limit, windowMs);
    }

    const response = await handler({ requestId, logger: log });
    if (!response.headers.has("x-request-id")) response.headers.set("x-request-id", requestId);

    log.info("Request completed", {
      method: request.method,
      path: new URL(request.url).pathname,
      status: response.status,
      durationMs: Math.round(performance.now() - startedAt),
    });

    return response;
  } catch (error) {
    return errorResponse(error, requestId, log, request);
  }
}

export { logger };
