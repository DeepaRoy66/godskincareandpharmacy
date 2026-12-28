import { timingSafeEqual } from "node:crypto";
import { getAdminKey } from "@/server/config/env";
import { UnauthorizedError } from "@/server/errors";
import { ok, withRoute } from "@/server/http/handler";
import { adminService } from "@/server/container";

export const dynamic = "force-dynamic";

function assertAdmin(request: Request): void {
  const provided = request.headers.get("x-admin-key") ?? "";
  const expected = getAdminKey();
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  if (providedBuffer.length !== expectedBuffer.length || !timingSafeEqual(providedBuffer, expectedBuffer)) {
    throw new UnauthorizedError("Invalid admin key.");
  }
}

/** GET /api/admin/summary — dashboard feed, protected by x-admin-key. */
export async function GET(request: Request) {
  return withRoute(
    request,
    async ({ requestId }) => {
      assertAdmin(request);
      const summary = adminService.summary();
      return ok(summary, { requestId });
    },
    { rateLimit: { bucket: "admin-summary", limit: 60, windowMs: 60_000 } },
  );
}
