"use client";

import { useEffect, useState } from "react";
import { SITE_NAME } from "@/lib/site";

/**
 * A camera shutter opening on the homepage.
 *
 * A cream panel with a hexagonal aperture — the shape a six-blade iris actually
 * makes — that opens outward to reveal the page, wordmark fading with it.
 *
 * Three deliberate constraints keep it from becoming the thing people remember
 * instead of the photographs:
 *   - once per browser session (sessionStorage), so it never plays on the
 *     second visit within a session;
 *   - skipped entirely under prefers-reduced-motion;
 *   - the page underneath is fully rendered and interactive the whole time —
 *     this is an overlay, never a loading gate, so nothing is blocked if the
 *     animation fails or JS is off.
 */
const SEEN_KEY = "sv-aperture-seen";

export function ApertureIntro() {
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // Private mode or blocked storage — play it, just don't remember.
    }
    setPhase("playing");
    const timer = window.setTimeout(() => setPhase("done"), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  if (phase !== "playing") return null;

  return (
    <div className="aperture" aria-hidden="true">
      <div className="aperture-blades" />
      <p className="aperture-word">{SITE_NAME}</p>
    </div>
  );
}

export default ApertureIntro;
