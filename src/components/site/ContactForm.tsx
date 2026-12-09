"use client";

import { useState } from "react";
import { REFERRAL_SOURCES, SESSION_TYPES } from "@/lib/leads";
import { NAP } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full border-0 border-b border-espresso/25 bg-transparent px-0 py-3 text-[16px] text-espresso outline-none transition-colors placeholder:text-muted/60 focus:border-sienna focus:ring-0";
const label = "block text-[11px] font-medium uppercase tracking-[0.22em] text-moss";

/**
 * Contact form.
 *
 * The 16px input font size is deliberate: anything smaller makes iOS Safari zoom
 * on focus, which on a mobile-first photography site is a real usability bug.
 *
 * Errors come back from the API keyed by field name, so server-side validation
 * (the authoritative kind) is what the user actually sees.
 */
export function ContactForm({ defaultSessionType }: { defaultSessionType?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrors({});
    setFormError("");

    const data = Object.fromEntries(new FormData(event.currentTarget).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.errors) setErrors(json.errors);
        setFormError(json.error ?? "Please check the highlighted fields and try again.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setFormError(
        `Couldn't reach the server. Please email ${NAP.email} directly and I'll get straight back to you.`
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="bg-moss p-10 text-background">
        <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.28em] text-sand">Message sent</p>
        <h2 className="font-serif text-2xl">Thanks — I&apos;ll be in touch.</h2>
        <p className="mt-3 max-w-prose leading-relaxed text-background/80">
          Your enquiry is in and a confirmation is on its way to your inbox. I reply to
          everything personally, usually within a day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {/* Honeypot — visually and semantically hidden from real users. */}
      <div className="absolute left-[-9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">
            Your name <span className="text-sienna">*</span>
          </label>
          <input id="name" name="name" required autoComplete="name" className={field} />
          {errors.name ? <p className="mt-1 text-sm text-red-700">{errors.name}</p> : null}
        </div>
        <div>
          <label className={label} htmlFor="email">
            Email address <span className="text-sienna">*</span>
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
          {errors.email ? <p className="mt-1 text-sm text-red-700">{errors.email}</p> : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="phone">
            Phone number <span className="text-sienna">*</span>
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} />
          {errors.phone ? <p className="mt-1 text-sm text-red-700">{errors.phone}</p> : null}
        </div>
        <div>
          <label className={label} htmlFor="sessionType">
            What kind of session? <span className="text-sienna">*</span>
          </label>
          <select
            id="sessionType"
            name="sessionType"
            required
            defaultValue={defaultSessionType ?? ""}
            className={field}
          >
            <option value="" disabled>
              Select one
            </option>
            {SESSION_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          {errors.sessionType ? (
            <p className="mt-1 text-sm text-red-700">{errors.sessionType}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="timeframe">
            When are you looking to book?
          </label>
          <input
            id="timeframe"
            name="timeframe"
            placeholder="A date, a month, or just “sometime this fall”"
            className={field}
          />
        </div>
        <div>
          <label className={label} htmlFor="referral">
            How did you hear about me?
          </label>
          <select id="referral" name="referral" defaultValue="" className={field}>
            <option value="">Select one</option>
            {REFERRAL_SOURCES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="message">
          Message <span className="text-sienna">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          placeholder="Tell me what you have in mind — the occasion, the vibe, locations you like, anything at all."
          className={field}
        />
        {errors.message ? <p className="mt-1 text-sm text-red-700">{errors.message}</p> : null}
      </div>

      {formError ? (
        <p role="alert" className="border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800">
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-full bg-sienna px-7 py-3 text-sm font-medium tracking-wide text-background transition-colors hover:bg-espresso disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

export default ContactForm;
