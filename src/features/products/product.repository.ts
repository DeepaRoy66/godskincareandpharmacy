import { getDb } from "@/server/db/client";
import type {
  BrandSummary,
  CategorySummary,
  ProductDetail,
  ProductQuery,
  ProductSummary,
} from "./product.types";

interface ProductRow {
  id: number;
  slug: string;
  name: string;
  brandId: number;
  brandName: string;
  brandSlug: string;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  price: number;
  compareAtPrice: number | null;
  size: string;
  skinConcern: string;
  image: string;
  rating: number;
  reviewCount: number;
  stock: number;
  isFeatured: number;
  isBestseller: number;
}

interface ProductDetailRow extends ProductRow {
  description: string;
  keyIngredients: string;
  howToUse: string;
  brandTagline: string;
  brandDescription: string;
  brandOrigin: string;
}

interface CategoryRow {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

interface BrandRow {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  origin: string;
  productCount: number;
}

const PRODUCT_SELECT = `
  SELECT
    p.id, p.slug, p.name,
    p.brand_id AS brandId, b.name AS brandName, b.slug AS brandSlug,
    p.category_id AS categoryId, c.name AS categoryName, c.slug AS categorySlug,
    p.price, p.compare_at_price AS compareAtPrice, p.size, p.skin_concern AS skinConcern,
    p.image, p.rating, p.review_count AS reviewCount, p.stock,
    p.is_featured AS isFeatured, p.is_bestseller AS isBestseller
  FROM products p
  JOIN brands b ON b.id = p.brand_id
  JOIN categories c ON c.id = p.category_id
`;

function mapProduct(row: ProductRow): ProductSummary {
  return {
    ...row,
    isFeatured: Boolean(row.isFeatured),
    isBestseller: Boolean(row.isBestseller),
  };
}

function escapeLike(value: string): string {
  return value.replace(/[\\%_]/g, (char) => `\\${char}`);
}

const ORDER_BY: Record<NonNullable<ProductQuery["sort"]>, string> = {
  featured: "p.is_bestseller DESC, p.is_featured DESC, p.rating DESC, p.id ASC",
  "price-asc": "p.price ASC, p.name ASC",
  "price-desc": "p.price DESC, p.name ASC",
  rating: "p.rating DESC, p.review_count DESC",
  newest: "p.id DESC",
};

export class ProductRepository {
  findMany(query: ProductQuery = {}): ProductSummary[] {
    const conditions: string[] = [];
    const params: Record<string, unknown> = {};

    if (query.category) {
      conditions.push("c.slug = @category");
      params.category = query.category;
    }
    if (query.brand) {
      conditions.push("b.slug = @brand");
      params.brand = query.brand;
    }
    if (query.featured) conditions.push("p.is_featured = 1");
    if (query.bestseller) conditions.push("p.is_bestseller = 1");
    if (query.q?.trim()) {
      conditions.push(
        "(p.name LIKE @q ESCAPE '\\' OR b.name LIKE @q ESCAPE '\\' OR p.skin_concern LIKE @q ESCAPE '\\' OR p.description LIKE @q ESCAPE '\\')",
      );
      params.q = `%${escapeLike(query.q.trim())}%`;
    }

    const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
    const orderBy = ORDER_BY[query.sort ?? "featured"];
    const limit = query.limit && query.limit > 0 ? `LIMIT @limit` : "";
    if (limit) params.limit = Math.min(query.limit ?? 100, 200);

    const rows = getDb()
      .prepare(`${PRODUCT_SELECT} ${where} ORDER BY ${orderBy} ${limit}`)
      .all(params) as ProductRow[];

    return rows.map(mapProduct);
  }

  findBySlug(slug: string): ProductDetail | null {
    const row = getDb()
      .prepare(
        `${PRODUCT_SELECT.replace(
          "p.is_featured AS isFeatured, p.is_bestseller AS isBestseller",
          `p.is_featured AS isFeatured, p.is_bestseller AS isBestseller,
           p.description, p.key_ingredients AS keyIngredients, p.how_to_use AS howToUse,
           b.tagline AS brandTagline, b.description AS brandDescription, b.origin AS brandOrigin`,
        )} WHERE p.slug = ?`,
      )
      .get(slug) as ProductDetailRow | undefined;

    if (!row) return null;

    let ingredients: string[] = [];
    try {
      const parsed: unknown = JSON.parse(row.keyIngredients);
      if (Array.isArray(parsed)) ingredients = parsed.filter((item): item is string => typeof item === "string");
    } catch {
      ingredients = [];
    }

    return {
      ...mapProduct(row),
      description: row.description,
      keyIngredients: ingredients,
      howToUse: row.howToUse,
      brandTagline: row.brandTagline,
      brandDescription: row.brandDescription,
      brandOrigin: row.brandOrigin,
    };
  }

  findByIds(ids: number[]): ProductSummary[] {
    if (ids.length === 0) return [];
    const placeholders = ids.map(() => "?").join(", ");
    const rows = getDb()
      .prepare(`${PRODUCT_SELECT} WHERE p.id IN (${placeholders})`)
      .all(...ids) as ProductRow[];
    return rows.map(mapProduct);
  }

  findCategories(): CategorySummary[] {
    return getDb()
      .prepare(
        `SELECT c.id, c.slug, c.name, c.description, c.image, COUNT(p.id) AS productCount
         FROM categories c
         LEFT JOIN products p ON p.category_id = c.id
         GROUP BY c.id
         ORDER BY c.sort_order ASC`,
      )
      .all() as CategoryRow[];
  }

  findBrands(): BrandSummary[] {
    return getDb()
      .prepare(
        `SELECT b.id, b.slug, b.name, b.tagline, b.description, b.origin, COUNT(p.id) AS productCount
         FROM brands b
         LEFT JOIN products p ON p.brand_id = b.id
         GROUP BY b.id
         ORDER BY b.sort_order ASC`,
      )
      .all() as BrandRow[];
  }
}
