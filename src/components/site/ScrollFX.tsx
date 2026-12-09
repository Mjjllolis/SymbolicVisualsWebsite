"use client";

import { useEffect } from "react";

/**
 * One client component drives every scroll effect on the page.
 *
 * Mount it once. It finds elements by data attribute rather than wrapping each
 * one in a React component, so the page ships a single small component and runs
 * a single rAF loop.
 *
 *   data-parallax="-0.18"  translateY by this fraction of the element's travel
 *                          through the viewport.
 *   data-rise              fades and lifts in on entry.
 *   data-scrub             writes --p (0 → 1) as the element scrolls through
 *                          the viewport, for scroll-linked ("Apple-style")
 *                          scenes. 0 when its top reaches the viewport top,
 *                          1 when its bottom reaches the viewport bottom — so a
 *                          tall section with a sticky child scrubs exactly
 *                          while the child is pinned.
 *
 * Reveal state is written as a `data-in` attribute, not a class: React owns
 * `className` and resets it on re-render, which would silently hide content
 * again. It never touches attributes it didn't render.
 *
 * Under prefers-reduced-motion the whole thing no-ops and CSS renders every
 * element in its final state.
 */
export function ScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;
    root.classList.add("fx-on");

    // --- Rise on entry ------------------------------------------------------
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    const observeAll = () =>
      document
        .querySelectorAll<HTMLElement>("[data-rise]:not([data-in])")
        .forEach((el) => io.observe(el));
    observeAll();

    // --- Parallax + scrub, one rAF loop ------------------------------------
    let layers: HTMLElement[] = [];
    let scrubs: HTMLElement[] = [];
    const collect = () => {
      layers = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
      scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    };
    collect();

    let frame = 0;
    const apply = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const el of layers) {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;
        const speed = parseFloat(el.dataset.parallax || "0");
        const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
        el.style.setProperty("--py", `${(progress * speed * 100).toFixed(2)}px`);
      }
      for (const el of scrubs) {
        const rect = el.getBoundingClientRect();
        const travel = rect.height - vh;
        const p = travel > 0 ? -rect.top / travel : 1 - rect.top / vh;
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(apply);
    };

    // Fast Refresh / client navigation can swap DOM nodes; pick up new ones.
    const mo = new MutationObserver(() => {
      observeAll();
      collect();
      onScroll();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove("fx-on");
    };
  }, []);

  return null;
}

export default ScrollFX;
