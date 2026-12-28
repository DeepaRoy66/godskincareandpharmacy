"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import type { NewsletterSignupResult } from "@/features/newsletter/newsletter.types";
import { apiClient, fieldErrorsFrom, getErrorMessage } from "@/lib/api-client";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");
    setFieldError(null);

    try {
      const result = await apiClient.post<{ subscription: NewsletterSignupResult }>("/api/newsletter", { email });
      setStatus("success");
      setMessage(
        result.subscription.alreadySubscribed
          ? "You're already part of the circle — keep an eye on your inbox."
          : "You're on the list. Welcome to the GOD circle.",
      );
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(getErrorMessage(error));
      setFieldError(fieldErrorsFrom(error).email ?? null);
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-center gap-3 rounded-2xl border border-sage/30 bg-sage/10 px-5 py-4 text-sm font-medium text-cream"
      >
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sage text-forest">
          <Check className="size-4" aria-hidden="true" />
        </span>
        {message}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (fieldError) setFieldError(null);
            }}
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldError)}
            aria-describedby={fieldError ? "newsletter-error" : undefined}
            className="field field-dark h-[3.1rem] rounded-full px-5"
            required
          />
        </div>
        <button type="submit" disabled={status === "loading"} className="btn btn-light h-[3.1rem] shrink-0">
          {status === "loading" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Joining…
            </>
          ) : (
            <>
              Join the circle
              <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
      {fieldError ? (
        <p id="newsletter-error" role="alert" className="mt-2.5 text-xs font-semibold text-[#f2b8a5]">
          {fieldError}
        </p>
      ) : null}
      {status === "error" && !fieldError ? (
        <p role="alert" className="mt-2.5 text-xs font-semibold text-[#f2b8a5]">
          {message}
        </p>
      ) : null}
      <p className="mt-3 text-xs leading-relaxed text-cream/45">
        One thoughtful email a month — routines, restocks and honest skincare notes. Unsubscribe anytime.
      </p>
    </form>
  );
}
