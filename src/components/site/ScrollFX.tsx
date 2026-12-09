"use client";

import { useEffect } from "react";

/**
 * One client component drives every scroll effect on the page.
 *
 * Mount it once. It finds elements by data attribute rather than wrapping each
 * one in a React component, so a page with forty animated elements still ships
 * a single ~1KB component and runs a single rAF loop.
 *
 *   data-parallax="-0.18"   translateY by this fraction of the element's travel
 *                           through the viewport. Negative drifts up (slower
 *                           than the page), positive drifts down.
 *   data-focus              starts blurred and slightly scaled, then racks into
 *                           focus when it enters view — a lens pulling focus.
 *   data-rise               fades and lifts in on entry.
 *
 * Everything is transform/filter/opacity only, so nothing here triggers layout.
 * Under prefers-reduced-motion the whole thing no-ops and every element is
 * rendered in its final state by CSS, so content is never hidden.
 */
export function ScrollFX() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const root = document.documentElement;
    root.classList.add("fx-on");

    // --- Focus-pull + rise, via IntersectionObserver ------------------------
    // IO rather than scroll maths: it fires once per element, off the main
    // thread, and works in every browser we care about (unlike scroll-driven
    // CSS animations, which Safari only picked up recently).
    const targets = document.querySelectorAll<HTMLElement>("[data-focus], [data-rise]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("fx-in");
          io.unobserve(entry.target); // one-way; re-animating on scroll-up is nauseating
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    targets.forEach((el) => io.observe(el));

    // --- Parallax ----------------------------------------------------------
    const layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;

    const apply = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of layers) {
        const rect = el.getBoundingClientRect();
        // Skip anything well outside the viewport — on a long page this keeps
        // the loop touching only the handful of layers actually on screen.
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;
        const speed = parseFloat(el.dataset.parallax || "0");
        // -1 when the element is entering from below, +1 once it has left above.
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
        el.style.setProperty("--py", `${(progress * speed * 100).toFixed(2)}px`);
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("fx-on");
    };
  }, []);

  return null;
}

export default ScrollFX;
