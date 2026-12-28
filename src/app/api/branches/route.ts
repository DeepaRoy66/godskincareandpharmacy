import { ok, withRoute } from "@/server/http/handler";
import { branchService } from "@/server/container";

export const dynamic = "force-dynamic";

/** GET /api/branches */
export async function GET(request: Request) {
  return withRoute(request, async ({ requestId }) => {
    const branches = branchService.list();
    return ok(branches, { meta: { count: branches.length }, requestId });
  });
}
