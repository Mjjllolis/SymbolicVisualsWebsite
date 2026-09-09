import { NextResponse } from "next/server";
import { escapeHtml, validateLead } from "@/lib/leads";
import { sendEmail, studioEmail } from "@/lib/email";
import { logLead } from "@/lib/firebase-admin";
import { ADDRESS_LINE, NAP, SITE_NAME, SITE_URL } from "@/lib/site";

// Nodemailer needs Node APIs, so this route cannot run on the Edge runtime.
export const runtime = "nodejs";

/**
 * Contact form endpoint. Two emails go out per submission:
 *   1. the lead notification to the studio, with Reply-To set to the enquirer
 *      so hitting reply in Gmail just works;
 *   2. an acknowledgement to the enquirer, which sets response expectations and
 *      makes the studio address a known sender for the follow-up.
 *
 * The acknowledgement is best-effort: if it fails the submission still counts,
 * because losing a lead over a bounced confirmation would be absurd.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed request." }, { status: 400 });
  }

  const result = validateLead((body ?? {}) as Record<string, unknown>);
  if (!result.ok) {
    return NextResponse.json({ ok: false, errors: result.errors }, { status: 400 });
  }

  const lead = result.lead;

  // Honeypot: accept and discard, so the bot sees success and stops retrying.
  if (lead.website) {
    return NextResponse.json({ ok: true });
  }

  const e = escapeHtml;
  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:6px 14px 6px 0;color:#6b6258;white-space:nowrap;">${label}</td><td style="padding:6px 0;">${e(value)}</td></tr>`
      : "";

  const studioHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;color:#1f1b16;max-width:560px;">
      <p style="font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#b08544;margin:0 0 6px;">New enquiry</p>
      <h2 style="margin:0 0 18px;font-size:22px;">${e(lead.sessionType)} — ${e(lead.name)}</h2>
      <table style="border-collapse:collapse;font-size:15px;">
        ${row("Name", lead.name)}
        ${row("Email", lead.email)}
        ${row("Phone", lead.phone)}
        ${row("Session", lead.sessionType)}
        ${row("Timeframe", lead.timeframe)}
        ${row("Heard via", lead.referral)}
      </table>
      <p style="margin:20px 0 6px;color:#6b6258;font-size:13px;">Message</p>
      <p style="margin:0;white-space:pre-wrap;line-height:1.6;">${e(lead.message)}</p>
      <p style="margin:24px 0 0;font-size:13px;color:#6b6258;">Sent from ${SITE_URL}/contact</p>
    </div>`;

  // Persist first, then email. If Firestore is configured the enquiry is on
  // record before anything that can silently fail gets a chance to; if it isn't,
  // this no-ops in microseconds.
  await logLead({
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    sessionType: lead.sessionType,
    timeframe: lead.timeframe,
    referral: lead.referral,
    message: lead.message,
  });

  const studioResult = await sendEmail({
    to: studioEmail(),
    subject: `New enquiry — ${lead.sessionType} — ${lead.name}`,
    html: studioHtml,
    replyTo: lead.email,
  });

  if (!studioResult.ok) {
    // Surface a real failure rather than a false success — a lead that silently
    // evaporates is worse than one that asks the client to email directly.
    console.error("[contact] studio notification failed:", studioResult.error);
    return NextResponse.json(
      {
        ok: false,
        error: `Something went wrong sending your message. Please email ${NAP.email} directly and I'll get straight back to you.`,
      },
      { status: 502 }
    );
  }

  const ackHtml = `
    <div style="font-family:system-ui,-apple-system,sans-serif;color:#1f1b16;max-width:560px;line-height:1.65;">
      <p>Hi ${e(lead.name.split(" ")[0])},</p>
      <p>Thanks for reaching out about ${e(lead.sessionType.toLowerCase())} — your message is in and I'll get back to you personally, usually within a day.</p>
      <p>If anything changes in the meantime, just reply to this email.</p>
      <p style="margin-top:28px;">— Mishawn<br/>
        <span style="color:#6b6258;font-size:14px;">${SITE_NAME} · ${ADDRESS_LINE}</span>
      </p>
    </div>`;

  await sendEmail({
    to: lead.email,
    subject: `Thanks for reaching out — ${SITE_NAME}`,
    html: ackHtml,
  });

  return NextResponse.json({ ok: true });
}
