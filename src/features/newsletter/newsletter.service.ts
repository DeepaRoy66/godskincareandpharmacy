import type { NewsletterRepository } from "./newsletter.repository";
import type { NewsletterSignupResult } from "./newsletter.types";

export class NewsletterService {
  constructor(private readonly subscribers: NewsletterRepository) {}

  subscribe(emailInput: string): NewsletterSignupResult {
    const email = emailInput.trim().toLowerCase();
    const inserted = this.subscribers.insert(email);
    return { email, alreadySubscribed: !inserted };
  }
}
