// Server-side Firebase Admin, used only to persist contact-form leads.
//
// Why persist at all when the form already emails? Because email is the one
// delivery path with no receipt: if SMTP is misconfigured, a Google App Password
// expires, or a message lands in spam, the enquiry is simply gone and nobody
// finds out until a client complains. A Firestore write is a second, independent
// record — cheap insurance on the single most valuable event on the site.
//
// Credentials: the same base64 service account the client portal already uses
// (FIREBASE_SERVICE_ACCOUNT_B64), so this app can point at the same project
// without provisioning anything new. Unset, every function here no-ops and the
// contact route carries on emailing — Firestore is additive, never required.
//
// Server-only. Never import this from a client component.

import { cert, getApp, getApps, initializeApp, type App } from "firebase-admin/app";
import { getFirestore, type Firestore } from "firebase-admin/firestore";

const APP_NAME = "symbolicvisuals-website";

export function firestoreConfigured(): boolean {
  return !!process.env.FIREBASE_SERVICE_ACCOUNT_B64;
}

let cached: Firestore | null = null;

function db(): Firestore | null {
  if (!firestoreConfigured()) return null;
  if (cached) return cached;

  try {
    const raw = Buffer.from(process.env.FIREBASE_SERVICE_ACCOUNT_B64!, "base64").toString("utf8");
    const serviceAccount = JSON.parse(raw) as {
      project_id: string;
      client_email: string;
      private_key: string;
    };

    const existing = getApps().find((a) => a.name === APP_NAME);
    const app: App =
      existing ??
      initializeApp(
        {
          credential: cert({
            projectId: serviceAccount.project_id,
            clientEmail: serviceAccount.client_email,
            // Newlines survive the env round-trip as literal "\n".
            privateKey: serviceAccount.private_key.replace(/\\n/g, "\n"),
          }),
        },
        APP_NAME
      );

    cached = getFirestore(existing ? getApp(APP_NAME) : app);
    return cached;
  } catch (err) {
    console.error("[firebase-admin] init failed — leads will not be persisted.", err);
    return null;
  }
}

export type LeadRecord = Record<string, unknown>;

/**
 * Best-effort write to `leads/{autoId}`. Never throws: a storage failure must
 * not turn a delivered enquiry into an error for the person who sent it.
 */
export async function logLead(lead: LeadRecord): Promise<void> {
  const store = db();
  if (!store) return;

  try {
    await store.collection("leads").add({
      ...lead,
      source: "symbolicvisuals.com/contact",
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("[firebase-admin] lead write failed", err);
  }
}
