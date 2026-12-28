import { ok, withRoute } from "@/server/http/handler";

export const dynamic = "force-dynamic";

/** Liveness probe — process is up and serving requests. */
export async function GET(request: Request) {
  return withRoute(request, async ({ requestId }) =>
    ok(
      {
        status: "ok",
        service: "god-skincare-pharmacy",
        uptimeSeconds: Math.round(process.uptime()),
        timestamp: new Date().toISOString(),
      },
      { requestId },
    ),
  );
}
