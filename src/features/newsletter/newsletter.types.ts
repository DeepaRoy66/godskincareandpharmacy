export interface NewsletterSubscriber {
  id: number;
  email: string;
  createdAt: string;
}

export interface NewsletterSignupResult {
  email: string;
  alreadySubscribed: boolean;
}
