import { getDb } from "@/server/db/client";
import type { Branch, BranchOption } from "./branch.types";

interface BranchRow {
  id: number;
  slug: string;
  name: string;
  city: string;
  province: string;
  address: string;
  phone: string;
  email: string;
  hoursWeekday: string;
  hoursSaturday: string;
  mapQuery: string;
  tagline: string;
  image: string;
  isFlagship: number;
  sortOrder: number;
}

const BRANCH_SELECT = `
  SELECT id, slug, name, city, province, address, phone, email,
         hours_weekday AS hoursWeekday, hours_saturday AS hoursSaturday,
         map_query AS mapQuery, tagline, image, is_flagship AS isFlagship, sort_order AS sortOrder
  FROM branches
`;

function mapBranch(row: BranchRow): Branch {
  return { ...row, isFlagship: Boolean(row.isFlagship) };
}

export class BranchRepository {
  findAll(): Branch[] {
    const rows = getDb().prepare(`${BRANCH_SELECT} ORDER BY sort_order ASC`).all() as BranchRow[];
    return rows.map(mapBranch);
  }

  findById(id: number): Branch | null {
    const row = getDb().prepare(`${BRANCH_SELECT} WHERE id = ?`).get(id) as BranchRow | undefined;
    return row ? mapBranch(row) : null;
  }

  findBySlug(slug: string): Branch | null {
    const row = getDb().prepare(`${BRANCH_SELECT} WHERE slug = ?`).get(slug) as BranchRow | undefined;
    return row ? mapBranch(row) : null;
  }

  findOptions(): BranchOption[] {
    return getDb()
      .prepare("SELECT id, name, city FROM branches ORDER BY sort_order ASC")
      .all() as BranchOption[];
  }
}
