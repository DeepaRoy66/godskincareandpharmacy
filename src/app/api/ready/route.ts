import { checkDatabase } from "@/server/db/client";
import { ok, withRoute } from "@/server/http/handler";

export const dynamic = "force-dynamic";

/** Readiness probe — verifies the database is reachable and seeded. */
export async function GET(request: Request) {
  return withRoute(request, async ({ requestId }) => {
    const database = checkDatabase();
    return ok(
      {
        status: database.ok && database.products > 0 ? "ready" : "degraded",
        checks: {
          database: { status: database.ok ? "ok" : "error", products: database.products },
        },
      },
      { status: database.ok && database.products > 0 ? 200 : 503, requestId },
    );
  });
}
