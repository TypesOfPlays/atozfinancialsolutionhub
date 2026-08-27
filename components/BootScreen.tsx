"use client";

import { useEffect, useRef, useState } from "react";
import s from "./BootScreen.module.css";
import { brand,
  asset,
} from "@/lib/site";

const CHAR_STAGGER = 34; // ms between letters
const HOLD = 1150; // ms before the curtain lifts
const LIFT = 900; // ms the lift itself takes

/**
 * Opening sequence: her name letterspaces open character by character over a
 * hairline rule, then the whole panel lifts to reveal the hero.
 *
 * It plays on every load, and never for a reduced-motion visitor. The markup is
 * server-rendered so there is no flash of the page before it appears, and a
 * blocking script at the top of the body hides it before first paint when it
 * should not run at all — including when JavaScript is unavailable.
 */
export default function BootScreen() {
  const [lifting, setLifting] = useState(false);
  const [done, setDone] = useState(false);
  const timers = useRef<number[]>([]);

  const finish = () => {
    if (done) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLifting(true);
    timers.current.push(
      window.setTimeout(() => {
        setDone(true);
        document.body.style.overflow = "";
      }, LIFT)
    );
  };

  useEffect(() => {
    // The head script already decided whether this should run at all.
    if (document.documentElement.getAttribute("data-boot") === "skip") {
      setDone(true);
      return;
    }

    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    timers.current.push(window.setTimeout(finish, HOLD));

    const onKey = () => finish();
    window.addEventListener("keydown", onKey);

    return () => {
      timers.current.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const letters = [...brand.lineOne];
  const ruleDelay = letters.length * CHAR_STAGGER + 160;

  return (
    <div
      className={`${s.boot} ${lifting ? s.lifting : ""} ${done ? s.done : ""}`}
      data-boot-screen=""
      onClick={finish}
      aria-hidden="true"
    >
      <div className={s.inner}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.logo}
          src={asset("/img/logo-mark.webp")}
          width={550}
          height={405}
          alt=""
          aria-hidden="true"
        />
        <p className={s.name}>
          {letters.map((ch, i) =>
            ch === " " ? (
              <span key={i} className={s.space} />
            ) : (
              <span
                key={i}
                className={s.char}
                style={{ ["--d" as string]: `${i * CHAR_STAGGER}ms` }}
              >
                {ch}
              </span>
            )
          )}
        </p>
        <span
          className={s.rule}
          style={{ ["--rd" as string]: `${ruleDelay}ms` }}
        />
        <p className={s.role} style={{ ["--rd" as string]: `${ruleDelay}ms` }}>
          {brand.lineTwo} · {brand.city}
        </p>
      </div>
    </div>
  );
}
