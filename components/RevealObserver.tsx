"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * One observer for the whole site. Elements carrying `.reveal` or `.linemask`
 * settle in once and are then released, so nothing keeps recalculating on scroll.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (document.documentElement.getAttribute("data-motion") !== "on") return;

    const targets = document.querySelectorAll<HTMLElement>(
      ".reveal:not(.is-in), .linemask:not(.is-in)"
    );
    if (!targets.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    targets.forEach((el) => io.observe(el));

    // Anything already above the fold on load settles immediately rather than
    // waiting for a scroll that may never come.
    const settleVisible = () => {
      targets.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
          el.classList.add("is-in");
          io.unobserve(el);
        }
      });
    };
    const raf = requestAnimationFrame(settleVisible);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
