import { createReference } from "@/server/reference";
import type { ContactRepository } from "./contact.repository";
import type { ContactMessage, CreateContactInput } from "./contact.types";

export class ContactService {
  constructor(private readonly messages: ContactRepository) {}

  create(input: CreateContactInput): ContactMessage {
    const id = this.messages.create({
      reference: createReference("MSG"),
      name: input.name,
      email: input.email.trim().toLowerCase(),
      phone: input.phone?.trim() || null,
      subject: input.subject,
      message: input.message,
    });

    const created = this.messages.findById(id);
    if (!created) throw new Error("Contact message was inserted but could not be read back.");
    return created;
  }
}
