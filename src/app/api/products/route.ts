import { parseProductQuery } from "@/features/products/product.schema";
import { ok, withRoute } from "@/server/http/handler";
import { productService } from "@/server/container";

export const dynamic = "force-dynamic";

/** GET /api/products?category=&brand=&q=&featured=true&sort=&limit= */
export async function GET(request: Request) {
  return withRoute(request, async ({ requestId }) => {
    const url = new URL(request.url);
    const query = parseProductQuery(Object.fromEntries(url.searchParams.entries()));
    const products = productService.list(query);

    return ok(products, {
      meta: { count: products.length, filters: query },
      requestId,
      headers: { "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" },
    });
  });
}
