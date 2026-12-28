"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, CheckCircle2, Loader2, RotateCcw, ShieldCheck } from "lucide-react";
import type { BranchOption } from "@/features/branches/branch.types";
import {
  CONSULTATION_CONCERNS,
  CONSULTATION_TIMES,
  type Consultation,
} from "@/features/consultations/consultation.types";
import { apiClient, fieldErrorsFrom, getErrorMessage } from "@/lib/api-client";
import { formatDate } from "@/lib/format";

export function ConsultationForm({ branches }: { branches: BranchOption[] }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [branchId, setBranchId] = useState(branches[0] ? String(branches[0].id) : "");
  const [concern, setConcern] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  // Computed in Nepal time so SSR and the client agree on the earliest bookable date.
  const [minDate] = useState(() =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kathmandu",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date()),
  );

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<Consultation | null>(null);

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
      const response = await apiClient.post<{ consultation: Consultation }>("/api/consultations", {
        name,
        phone,
        email: email.trim() || undefined,
        branchId: Number(branchId),
        concern,
        preferredDate: preferredDate || undefined,
        preferredTime: preferredTime || undefined,
        message: message.trim() || undefined,
      });
      setResult(response.consultation);
    } catch (error) {
      setFormError(getErrorMessage(error));
      setErrors(fieldErrorsFrom(error));
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setResult(null);
    setName("");
    setPhone("");
    setEmail("");
    setConcern("");
    setPreferredDate("");
    setPreferredTime("");
    setMessage("");
    setErrors({});
    setFormError(null);
  };

  if (result) {
    return (
      <div role="status" className="flex h-full flex-col justify-center py-2">
        <span className="grid size-16 place-items-center rounded-full bg-mist text-forest">
          <CheckCircle2 className="size-8" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <p className="eyebrow mt-6">Consultation requested</p>
        <h3 className="mt-4 font-display text-[2.5rem] leading-[1.02] tracking-[-0.02em] text-forest">
          We&apos;ll see you soon, {result.name.split(" ")[0]}.
        </h3>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/65">
          Our team at <strong className="font-semibold text-forest">{result.branchName}</strong> will call you on{" "}
          <strong className="font-semibold text-forest">{result.phone}</strong> to confirm your slot. Consultations are
          free and usually take 15–20 minutes.
        </p>

        <dl className="mt-7 grid gap-4 rounded-3xl border border-forest/10 bg-cream/60 p-5 sm:grid-cols-2">
          <div>
            <dt className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">Reference</dt>
            <dd className="mt-1.5 font-mono text-sm font-bold tracking-wide text-forest">{result.reference}</dd>
          </div>
          <div>
            <dt className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">Concern</dt>
            <dd className="mt-1.5 text-sm font-semibold text-forest">{result.concern}</dd>
          </div>
          <div>
            <dt className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">Preferred date</dt>
            <dd className="mt-1.5 text-sm font-semibold text-forest">
              {result.preferredDate ? formatDate(result.preferredDate, { weekday: "short" }) : "We'll help you pick"}
            </dd>
          </div>
          <div>
            <dt className="text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ink/45">Preferred time</dt>
            <dd className="mt-1.5 text-sm font-semibold text-forest">{result.preferredTime ?? "Flexible"}</dd>
          </div>
        </dl>

        <div className="mt-6 rounded-2xl bg-mist/70 p-4 text-xs leading-relaxed text-forest/80">
          <strong className="font-bold">Bring with you:</strong> a list or photo of the products you currently use, any
          prescription from your dermatologist, and your questions. That is all we need.
        </div>

        <button type="button" onClick={reset} className="btn btn-outline mt-7 self-start">
          <RotateCcw className="size-4" aria-hidden="true" />
          Book another consultation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-[2.2rem] leading-none tracking-[-0.02em] text-forest">
            Book your consultation
          </h3>
          <p className="mt-2 text-sm text-ink/55">Takes less than a minute. No payment needed.</p>
        </div>
        <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-mist text-forest sm:grid">
          <CalendarDays className="size-5" strokeWidth={1.6} aria-hidden="true" />
        </span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-name" className="field-label">
            Full name
          </label>
          <input
            id="consult-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              clearError("name");
            }}
            placeholder="e.g. Prerana Thapa"
            className="field"
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name ? <p className="field-error">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="consult-phone" className="field-label">
            Mobile number
          </label>
          <input
            id="consult-phone"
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
            required
          />
          {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
        </div>

        <div>
          <label htmlFor="consult-branch" className="field-label">
            Preferred branch
          </label>
          <select
            id="consult-branch"
            name="branchId"
            value={branchId}
            onChange={(event) => {
              setBranchId(event.target.value);
              clearError("branchId");
            }}
            className="field"
            aria-invalid={Boolean(errors.branchId)}
            required
          >
            {branches.map((branch) => (
              <option key={branch.id} value={branch.id}>
                {branch.name}
              </option>
            ))}
          </select>
          {errors.branchId ? <p className="field-error">{errors.branchId}</p> : null}
        </div>

        <div>
          <label htmlFor="consult-concern" className="field-label">
            Main skin concern
          </label>
          <select
            id="consult-concern"
            name="concern"
            value={concern}
            onChange={(event) => {
              setConcern(event.target.value);
              clearError("concern");
            }}
            className="field"
            aria-invalid={Boolean(errors.concern)}
            required
          >
            <option value="" disabled>
              Choose a concern
            </option>
            {CONSULTATION_CONCERNS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          {errors.concern ? <p className="field-error">{errors.concern}</p> : null}
        </div>

        <div>
          <label htmlFor="consult-date" className="field-label">
            Preferred date <span className="normal-case tracking-normal opacity-60">(optional)</span>
          </label>
          <input
            id="consult-date"
            name="preferredDate"
            type="date"
            min={minDate || undefined}
            value={preferredDate}
            onChange={(event) => {
              setPreferredDate(event.target.value);
              clearError("preferredDate");
            }}
            className="field"
            aria-invalid={Boolean(errors.preferredDate)}
          />
          {errors.preferredDate ? <p className="field-error">{errors.preferredDate}</p> : null}
        </div>

        <div>
          <label htmlFor="consult-time" className="field-label">
            Preferred time <span className="normal-case tracking-normal opacity-60">(optional)</span>
          </label>
          <select
            id="consult-time"
            name="preferredTime"
            value={preferredTime}
            onChange={(event) => {
              setPreferredTime(event.target.value);
              clearError("preferredTime");
            }}
            className="field"
            aria-invalid={Boolean(errors.preferredTime)}
          >
            <option value="">Any time that works</option>
            {CONSULTATION_TIMES.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {errors.preferredTime ? <p className="field-error">{errors.preferredTime}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consult-email" className="field-label">
            Email <span className="normal-case tracking-normal opacity-60">(optional)</span>
          </label>
          <input
            id="consult-email"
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
          />
          {errors.email ? <p className="field-error">{errors.email}</p> : null}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="consult-message" className="field-label">
            Anything we should know? <span className="normal-case tracking-normal opacity-60">(optional)</span>
          </label>
          <textarea
            id="consult-message"
            name="message"
            rows={3}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              clearError("message");
            }}
            placeholder="Products you're using, allergies, or what you'd like to achieve…"
            className="field resize-none"
            aria-invalid={Boolean(errors.message)}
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

      <button type="submit" disabled={submitting} className="btn btn-primary btn-lg mt-7 w-full">
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Reserving your slot…
          </>
        ) : (
          <>
            Request my free consultation
            <ArrowRight className="icon-arrow size-4" aria-hidden="true" />
          </>
        )}
      </button>

      <p className="mt-3.5 flex items-start justify-center gap-2 text-center text-[0.7rem] leading-relaxed text-ink/48">
        <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-moss" aria-hidden="true" />
        We only use your number to confirm this appointment. No spam, ever.
      </p>
    </form>
  );
}
