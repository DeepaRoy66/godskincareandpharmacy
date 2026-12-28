"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Loader2, RotateCcw } from "lucide-react";
import { CONTACT_SUBJECTS } from "@/features/contact/contact.types";
import { apiClient, fieldErrorsFrom, getErrorMessage } from "@/lib/api-client";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState<string | null>(null);

  const clearError = (field: string) => {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setFormError(null);
    setErrors({});

    try {
      const response = await apiClient.post<{ reference: string }>("/api/contact", {
        name,
        email,
        phone: phone.trim() || undefined,
        subject,
        message,
      });
      setReference(response.reference);
    } catch (error) {
      setFormError(getErrorMessage(error));
      setErrors(fieldErrorsFrom(error));
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setReference(null);
    setName("");
    setEmail("");
    setPhone("");
    setSubject("");
    setMessage("");
    setErrors({});
    setFormError(null);
  };

  if (reference) {
    return (
      <div role="status" className="flex h-full flex-col justify-center py-4">
        <span className="grid size-16 place-items-center rounded-full bg-mist text-forest">
          <CheckCircle2 className="size-8" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <p className="eyebrow mt-6">Message received</p>
        <h3 className="mt-4 font-display text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-forest">
          Thank you, {name.split(" ")[0] || "friend"}.
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65">
          Your note is with our pharmacy team. We reply to most messages within one working day — usually sooner during
          store hours. If it is urgent, please call your nearest branch directly.
        </p>
        <div className="mt-6 inline-flex w-fit items-center gap-3 rounded-full border border-forest/12 bg-cream/70 px-5 py-3">
          <span className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">Reference</span>
          <span className="font-mono text-sm font-bold tracking-wide text-forest">{reference}</span>
        </div>
        <button type="button" onClick={reset} className="btn btn-outline mt-8 self-start">
          <RotateCcw className="size-4" aria-hidden="true" />
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2 className="font-display text-[2.3rem] leading-none tracking-[-0.02em] text-forest">Send us a message</h2>
      <p className="mt-2.5 text-sm leading-relaxed text-ink/58">
        Product question, order help or just not sure where to start? Write to us and a real person from the pharmacy
        team will reply.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="field-label">
            Full name
          </label>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            placeholder="e.g. Suman Adhikari"
            className="field"
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="field-label">
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            placeholder="you@example.com"
            className="field"
            aria-invalid={Boolean(errors.email)}
            required
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-phone" className="field-label">
            Mobile number <span className="normal-case tracking-normal opacity-60">(optional)</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value);
              clearError("phone");
            }}
            placeholder="98XXXXXXXX"
            className="field"
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="contact-subject" className="field-label">
            What is it about?
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(event) => {
              setSubject(event.target.value);
              clearError("subject");
            }}
            className="field"
            aria-invalid={Boolean(errors.subject)}
            required
          >
            <option value="" disabled>
              Choose a subject
            </option>
            {CONTACT_SUBJECTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.subject ? <p className="field-error">{errors.subject}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="field-label">
            Your message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              clearError("message");
            }}
            placeholder="Tell us a little about your skin concern, the product you're looking for, or how we can help…"
            className="field resize-none"
            aria-invalid={Boolean(errors.message)}
            required
          />
          {errors.message ? <p className="field-error">{errors.message}</p> : null}
        </div>
      </div>

      {formError ? (
        <p
          role="alert"
          className="mt-5 rounded-2xl border border-red-900/15 bg-red-50 px-4 py-3 text-sm font-medium text-red-900"
        >
          {formError}
        </p>
      ) : null}

      <button type="submit" disabled={submitting} className="btn btn-primary btn-lg mt-7 w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="mt-3.5 text-[0.7rem] leading-relaxed text-ink/48">
        We only use your details to reply to this message. Please do not share sensitive medical information here — bring
        prescriptions to the branch instead.
      </p>
    </form>
  );
}
