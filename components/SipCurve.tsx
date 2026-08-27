"use client";

import { useEffect, useRef, useState } from "react";
import s from "./SipCurve.module.css";

/**
 * The one piece of market motion on the site.
 *
 * It is not decoration: it draws the actual arithmetic of a monthly SIP —
 * contributions as a straight dashed line, value as a compounding curve, and the
 * widening gap between them as the return. Every number below is computed here
 * from the stated assumptions, not typed in by hand, and the assumptions are
 * printed on the page. Illustrative, and labelled as such.
 */

const MONTHLY = 5000;
const YEARS = 20;
const ANNUAL_RATE = 0.12;

const W = 900;
const H = 340;
const PAD = { top: 18, right: 16, bottom: 34, left: 52 };

function futureValue(months: number): number {
  const i = ANNUAL_RATE / 12;
  if (months === 0) return 0;
  return MONTHLY * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
}

function formatCrLakh(n: number): string {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)} Cr`;
  return `₹${Math.round(n / 1e5)} L`;
}

export default function SipCurve() {
  const wrap = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const totalMonths = YEARS * 12;
  const finalValue = futureValue(totalMonths);
  const totalInvested = MONTHLY * totalMonths;
  const yMax = finalValue * 1.06;

  const x = (m: number) =>
    PAD.left + (m / totalMonths) * (W - PAD.left - PAD.right);
  const y = (v: number) =>
    H - PAD.bottom - (v / yMax) * (H - PAD.top - PAD.bottom);

  // Sample yearly so the curve is smooth but the path stays small.
  const steps = Array.from({ length: YEARS * 2 + 1 }, (_, k) => k * 6);

  const valuePath = steps
    .map((m, k) => `${k === 0 ? "M" : "L"}${x(m).toFixed(1)},${y(futureValue(m)).toFixed(1)}`)
    .join("");

  const investedPath = `M${x(0).toFixed(1)},${y(0).toFixed(1)}L${x(totalMonths).toFixed(1)},${y(totalInvested).toFixed(1)}`;

  // The filled wedge between the two lines: this is the return.
  const gapPath =
    valuePath +
    `L${x(totalMonths).toFixed(1)},${y(totalInvested).toFixed(1)}` +
    `L${x(0).toFixed(1)},${y(0).toFixed(1)}Z`;

  // Rough path length so the draw-on has something to count down.
  const len = Math.round(W * 1.5);

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => f * yMax);
  const xTicks = [0, 5, 10, 15, 20];

  return (
    <div className={s.wrap} ref={wrap}>
      <div className={`${s.frame} ${drawn ? s.drawn : ""}`}>
        <svg
          className={s.svg}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label={`Illustrative chart: ₹${MONTHLY.toLocaleString("en-IN")} invested monthly for ${YEARS} years at ${ANNUAL_RATE * 100}% a year grows from ₹${totalInvested.toLocaleString("en-IN")} contributed to about ${formatCrLakh(finalValue)}.`}
        >
          {yTicks.map((v, k) => (
            <g key={k}>
              <line
                className={s.grid}
                x1={PAD.left}
                y1={y(v)}
                x2={W - PAD.right}
                y2={y(v)}
              />
              <text className={s.tick} x={0} y={y(v) + 3.5}>
                {v === 0 ? "0" : formatCrLakh(v)}
              </text>
            </g>
          ))}

          {xTicks.map((yr) => (
            <text
              key={yr}
              className={s.tick}
              x={x(yr * 12)}
              y={H - PAD.bottom + 20}
              textAnchor={yr === 0 ? "start" : yr === YEARS ? "end" : "middle"}
            >
              {yr === 0 ? "Yr 0" : `${yr}`}
            </text>
          ))}

          <path className={s.gap} d={gapPath} />
          <path className={s.invested} d={investedPath} />
          <path
            className={s.value}
            d={valuePath}
            style={{ ["--len" as string]: len }}
          />
          <circle
            className={s.marker}
            cx={x(totalMonths)}
            cy={y(finalValue)}
            r={4}
          />
        </svg>
      </div>

      <div className={s.legend}>
        <div className={s.item}>
          <span className={s.itemHead}>
            <span className={`${s.swatch} ${s.swatchDashed}`} />
            You put in
          </span>
          <span className={`${s.amount} num`}>
            {formatCrLakh(totalInvested)}
          </span>
        </div>
        <div className={s.item}>
          <span className={s.itemHead}>
            <span className={s.swatch} />
            It becomes
          </span>
          <span className={`${s.amount} ${s.amountEmber} num`}>
            {formatCrLakh(finalValue)}
          </span>
        </div>
        <div className={s.item}>
          <span className={s.itemHead}>The difference</span>
          <span className={`${s.amount} num`}>
            {formatCrLakh(finalValue - totalInvested)}
          </span>
        </div>
      </div>

      <p className={s.caption}>
        Illustrative only. ₹{MONTHLY.toLocaleString("en-IN")} invested every month
        for {YEARS} years, assuming {ANNUAL_RATE * 100}% a year. Mutual funds do
        not offer a guaranteed return and actual results will differ. The point
        of the picture is the shape, not the figure: the gap between what you put
        in and what you end up with is made almost entirely of time.
      </p>
    </div>
  );
}
