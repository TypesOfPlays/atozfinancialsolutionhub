"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The phrase a section turns on: jade italic, underscored by a drawn swash.
 *
 * It watches itself rather than inheriting a parent's reveal class. Different
 * sections use different reveal mechanisms — the global observer, or a
 * component's own local state — and a shared primitive cannot depend on which.
 *
 * One per section: it is the only non-straight line in the system, so it stops
 * reading as a gesture the moment it appears twice on a screen.
 */
export default function Turn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      document.documentElement.getAttribute("data-motion") !== "on" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setDrawn(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span className={`turn ${drawn ? "turn-drawn" : ""}`} ref={ref}>
      {children}
      <svg
        className="swash"
        viewBox="0 0 300 14"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="swashPath"
          d="M2 9.5C48 4.2 104 2.4 158 3.6c40 .9 84 3.4 140 6.6"
        />
      </svg>
    </span>
  );
}

/**
 * Splits a sentence around its emphasised phrase and sets that phrase as the
 * turn. Falls back to plain text when the phrase is not found, so a content
 * edit can never blank a line.
 */
export function TurnedLine({
  text,
  emphasis,
}: {
  text: string;
  emphasis: string;
}) {
  const at = emphasis ? text.indexOf(emphasis) : -1;
  if (at === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Turn>{emphasis}</Turn>
      {text.slice(at + emphasis.length)}
    </>
  );
}
