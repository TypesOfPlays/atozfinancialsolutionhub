"use client";

import { useEffect, useRef } from "react";

/**
 * Drifts its children against the scroll so a column can overlap and outpace
 * the one beside it. Transform-only and rAF-throttled, so it stays cheap on a
 * mid-range phone, and it does nothing at all under reduced motion.
 *
 * `speed` is a fraction of the distance scrolled: negative rises, positive sinks.
 */
export default function Parallax({
  speed = -0.08,
  className,
  disableBelow = 980,
  children,
}: {
  speed?: number;
  className?: string;
  /** Below this viewport width the effect is skipped entirely. */
  disableBelow?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let active = window.innerWidth >= disableBelow;

    const apply = () => {
      raf = 0;
      if (!active) {
        el.style.transform = "";
        return;
      }
      const rect = el.getBoundingClientRect();
      // 0 when the element's centre is at the viewport centre.
      const fromCentre = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translate3d(0, ${(fromCentre * speed).toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };

    const onResize = () => {
      active = window.innerWidth >= disableBelow;
      onScroll();
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [speed, disableBelow]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
