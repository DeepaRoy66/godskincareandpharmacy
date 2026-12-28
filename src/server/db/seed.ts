import type Database from "better-sqlite3";
import { logger } from "@/server/logger";
import { seedBrands, seedBranches, seedCategories, seedProducts } from "./seed-data";

interface CountRow {
  count: number;
}

/**
 * Idempotent seed: only populates an empty database, so restarts and
 * redeployments never duplicate catalog rows.
 */
export function seedDatabase(db: Database.Database): void {
  const existing = db.prepare("SELECT COUNT(*) AS count FROM branches").get() as CountRow;
  if (existing.count > 0) return;

  const seed = db.transaction(() => {
    const insertBranch = db.prepare(`
      INSERT INTO branches (slug, name, city, province, address, phone, email, hours_weekday, hours_saturday, map_query, tagline, image, is_flagship, sort_order)
      VALUES (@slug, @name, @city, @province, @address, @phone, @email, @hoursWeekday, @hoursSaturday, @mapQuery, @tagline, @image, @isFlagship, @sortOrder)
    `);
    for (const branch of seedBranches) insertBranch.run(branch);

    const insertBrand = db.prepare(`
      INSERT INTO brands (slug, name, tagline, description, origin, sort_order)
      VALUES (@slug, @name, @tagline, @description, @origin, @sortOrder)
    `);
    for (const brand of seedBrands) insertBrand.run(brand);

    const insertCategory = db.prepare(`
      INSERT INTO categories (slug, name, description, image, sort_order)
      VALUES (@slug, @name, @description, @image, @sortOrder)
    `);
    for (const category of seedCategories) insertCategory.run(category);

    const brandIds = new Map(
      (db.prepare("SELECT id, slug FROM brands").all() as { id: number; slug: string }[]).map((row) => [row.slug, row.id]),
    );
    const categoryIds = new Map(
      (db.prepare("SELECT id, slug FROM categories").all() as { id: number; slug: string }[]).map((row) => [row.slug, row.id]),
    );

    const insertProduct = db.prepare(`
      INSERT INTO products (slug, name, brand_id, category_id, price, compare_at_price, size, skin_concern, description, key_ingredients, how_to_use, image, rating, review_count, stock, is_featured, is_bestseller)
      VALUES (@slug, @name, @brandId, @categoryId, @price, @compareAtPrice, @size, @skinConcern, @description, @keyIngredients, @howToUse, @image, @rating, @reviewCount, @stock, @isFeatured, @isBestseller)
    `);

    for (const product of seedProducts) {
      const brandId = brandIds.get(product.brand);
      const categoryId = categoryIds.get(product.category);
      if (!brandId || !categoryId) {
        throw new Error(`Seed error: unknown brand/category for ${product.slug}`);
      }

      insertProduct.run({
        slug: product.slug,
        name: product.name,
        brandId,
        categoryId,
        price: product.price,
        compareAtPrice: product.compareAtPrice,
        size: product.size,
        skinConcern: product.skinConcern,
        description: product.description,
        keyIngredients: JSON.stringify(product.keyIngredients),
        howToUse: product.howToUse,
        image: product.image,
        rating: product.rating,
        reviewCount: product.reviewCount,
        stock: product.stock,
        isFeatured: product.isFeatured ? 1 : 0,
        isBestseller: product.isBestseller ? 1 : 0,
      });
    }
  });

  seed();
  logger.info("Database seeded", {
    branches: seedBranches.length,
    brands: seedBrands.length,
    categories: seedCategories.length,
    products: seedProducts.length,
  });
}
