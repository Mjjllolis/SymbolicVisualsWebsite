// The contact-form lead: one type, one validator, shared by the client form and
// the API route so the two can never disagree about what a valid enquiry is.

export const SESSION_TYPES = [
  "Wedding",
  "Senior Portraits",
  "LSU Graduation",
  "Headshots",
  "General Portraits",
  "Events",
  "Homecoming / Prom",
  "Branding / Content",
  "Real Estate",
  "360 Virtual Tour",
  "Studio Rental",
  "Other (write in message)",
] as const;

export const REFERRAL_SOURCES = [
  "Instagram",
  "Facebook",
  "Google search",
  "From a friend",
  "Worked together before",
  "Other",
] as const;

export type Lead = {
  name: string;
  email: string;
  phone: string;
  sessionType: string;
  /** Free text — "October", "spring 2027", an exact date. Deliberately not a date input. */
  timeframe: string;
  referral: string;
  message: string;
  /** Honeypot. Real people leave it empty; bots fill every field they find. */
  website?: string;
};

export type ValidationResult = { ok: true; lead: Lead } | { ok: false; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateLead(input: Partial<Record<keyof Lead, unknown>>): ValidationResult {
  const errors: Record<string, string> = {};
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const lead: Lead = {
    name: str(input.name),
    email: str(input.email),
    phone: str(input.phone),
    sessionType: str(input.sessionType),
    timeframe: str(input.timeframe),
    referral: str(input.referral),
    message: str(input.message),
    website: str(input.website),
  };

  if (lead.name.length < 2) errors.name = "Please tell me your name.";
  if (!EMAIL_RE.test(lead.email)) errors.email = "That email address doesn't look right.";
  if (lead.phone.replace(/\D/g, "").length < 10) errors.phone = "Please include a phone number.";
  if (!lead.sessionType) errors.sessionType = "Pick the kind of session you're after.";
  if (lead.message.length < 10) errors.message = "A sentence or two about what you have in mind.";

  // Cheap upper bounds — nothing legitimate is longer, and they cap what a bot
  // can push into an email body.
  if (lead.message.length > 4000) errors.message = "That's longer than the form accepts.";
  if (lead.name.length > 120) errors.name = "That name is too long.";

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead };
}

/** Escape before interpolating anything user-supplied into an email body. */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
