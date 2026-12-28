import { ConflictError, ValidationError } from "@/server/errors";
import { createReference, todayInNepal } from "@/server/reference";
import type { BranchRepository } from "@/features/branches/branch.repository";
import type { ConsultationRepository } from "./consultation.repository";
import type { CreateConsultationInput, Consultation } from "./consultation.types";

export class ConsultationService {
  constructor(
    private readonly consultations: ConsultationRepository,
    private readonly branches: BranchRepository,
  ) {}

  create(input: CreateConsultationInput): Consultation {
    const branch = this.branches.findById(input.branchId);
    if (!branch) {
      throw new ValidationError([{ field: "branchId", message: "Please choose one of our branches." }]);
    }

    if (input.preferredDate) {
      const today = todayInNepal();
      if (input.preferredDate < today) {
        throw new ValidationError([{ field: "preferredDate", message: "Please pick today or a future date." }]);
      }
      const parsed = new Date(`${input.preferredDate}T00:00:00Z`);
      if (Number.isNaN(parsed.getTime())) {
        throw new ValidationError([{ field: "preferredDate", message: "Please pick a valid date." }]);
      }
    }

    const reference = createReference("CON");

    try {
      const id = this.consultations.create({
        reference,
        name: input.name,
        phone: input.phone,
        email: input.email?.trim() ? input.email.trim().toLowerCase() : null,
        branchId: input.branchId,
        concern: input.concern,
        preferredDate: input.preferredDate || null,
        preferredTime: input.preferredTime || null,
        message: input.message?.trim() || null,
      });

      const created = this.consultations.findById(id);
      if (!created) throw new Error("Consultation was inserted but could not be read back.");
      return created;
    } catch (error) {
      if (error instanceof Error && error.message.includes("UNIQUE constraint failed: consultations.reference")) {
        throw new ConflictError("We could not generate a unique booking reference. Please try again.");
      }
      throw error;
    }
  }
}
