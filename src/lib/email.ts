// Server-only email via Google Workspace SMTP (nodemailer).
//
// This mirrors the sender already in production on the client portal
// (symbolicvisuals-projects/src/lib/email.ts) on purpose: same mailbox, same
// App Password, same "Send mail as" aliases, so deliverability from
// symbolicvisuals.com is a known quantity rather than something to re-earn.
//
// Env:
//   GMAIL_USER          — the mailbox SMTP authenticates as
//   GMAIL_APP_PASSWORD  — a 16-char Google App Password, NOT the account password
//   EMAIL_CONTACT       — From for contact-form mail (contact@symbolicvisuals.com)
//   EMAIL_FROM_NAME     — display name
//   NOTIFY_STUDIO_EMAIL — where lead notifications land
//
// The From address must be on the same domain as GMAIL_USER and be registered
// under Gmail -> Settings -> Accounts -> "Send mail as". If it isn't, DKIM
// won't align with From, DMARC fails, and the mail goes to spam — so we fall
// back to GMAIL_USER rather than send something undeliverable.

import nodemailer from "nodemailer";
import { NAP } from "./site";

export function emailConfigured(): boolean {
  return !!(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

export function studioEmail(): string {
  return process.env.NOTIFY_STUDIO_EMAIL || process.env.GMAIL_USER || NAP.email;
}

let transporter: nodemailer.Transporter | null = null;

function getTransport(): nodemailer.Transporter | null {
  if (!emailConfigured()) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        // Google displays App Passwords as "abcd efgh ijkl mnop"; the spaces are
        // presentational and SMTP rejects them. Accept a verbatim paste.
        pass: (process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, ""),
      },
    });
  }
  return transporter;
}

/** Same-domain check — see the DKIM note above. */
function fromAddress(): string {
  const user = process.env.GMAIL_USER || "";
  const name = process.env.EMAIL_FROM_NAME || "Symbolic Visuals";
  const desired = process.env.EMAIL_CONTACT || NAP.email;
  const domainOf = (a: string) => a.split("@")[1]?.toLowerCase() ?? "";
  const address = domainOf(desired) === domainOf(user) ? desired : user;
  return `"${name}" <${address}>`;
}

/** Derive a text/plain part. Mail with no plaintext alternative reads as spam. */
function htmlToText(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<\/(p|div|h1|h2|h3|li|tr)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function sendEmail(args: {
  to: string | string[];
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<{ ok: boolean; error?: string }> {
  const transport = getTransport();
  if (!transport) return { ok: false, error: "email-not-configured" };

  try {
    await transport.sendMail({
      from: fromAddress(),
      to: args.to,
      subject: args.subject,
      html: args.html,
      text: htmlToText(args.html),
      ...(args.replyTo ? { replyTo: args.replyTo } : {}),
    });
    return { ok: true };
  } catch (err) {
    console.error("[email] send failed", err);
    return { ok: false, error: err instanceof Error ? err.message : "send-failed" };
  }
}
