import { NotFoundError } from "@/server/errors";
import type { BranchRepository } from "./branch.repository";
import type { Branch, BranchOption } from "./branch.types";

export class BranchService {
  constructor(private readonly branches: BranchRepository) {}

  list(): Branch[] {
    return this.branches.findAll();
  }

  options(): BranchOption[] {
    return this.branches.findOptions();
  }

  getById(id: number): Branch {
    const branch = this.branches.findById(id);
    if (!branch) throw new NotFoundError("Branch", id);
    return branch;
  }

  getBySlug(slug: string): Branch {
    const branch = this.branches.findBySlug(slug);
    if (!branch) throw new NotFoundError("Branch", slug);
    return branch;
  }

  getFlagship(): Branch {
    return this.list().find((branch) => branch.isFlagship) ?? this.list()[0];
  }
}
