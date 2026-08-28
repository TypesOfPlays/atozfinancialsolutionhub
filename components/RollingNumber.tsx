"use client";

import { useEffect, useRef, useState } from "react";
import s from "./RollingNumber.module.css";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/**
 * Rolls a figure up when it arrives, like a counter settling.
 *
 * Every digit is a stacked column of 0–9 that is translated to its own value,
 * so the animation is a handful of CSS transforms rather than a number being
 * repainted every frame. Non-numeric characters (the "+") are passed straight
 * through.
 *
 * Screen readers get the finished value; the moving parts are hidden from them.
 */
export default function RollingNumber({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      document.documentElement.getAttribute("data-motion") !== "on" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setRolled(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRolled(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const chars = [...value];

  return (
    <span
      ref={ref}
      className={`${s.roll} ${rolled ? s.rolled : ""} ${className || ""}`}
    >
      <span className="sr">{value}</span>
      <span aria-hidden="true" style={{ display: "inline-flex", alignItems: "baseline" }}>
        {chars.map((ch, i) => {
          const n = DIGITS.indexOf(ch);
          if (n === -1) {
            return (
              <span className={s.static} key={i}>
                {ch}
              </span>
            );
          }
          return (
            <span className={s.digit} key={i}>
              <span
                className={s.column}
                style={{
                  ["--to" as string]: `-${n}em`,
                  ["--d" as string]: `${i * 90}ms`,
                }}
              >
                {DIGITS.map((d) => (
                  <span className={s.cell} key={d}>
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
