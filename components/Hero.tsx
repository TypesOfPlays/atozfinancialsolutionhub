"use client";

import { useEffect, useRef } from "react";
import SiteLink from "@/components/SiteLink";
import s from "./Hero.module.css";
import { ArrowDown, ArrowUpRight, WhatsApp } from "./Icons";
import RollingNumber from "./RollingNumber";
import {
  brand,
  person,
  figures,
  whatsappLink,
  DEFAULT_WA_MESSAGE,
  asset,
} from "@/lib/site";

export default function Hero() {
  const portrait = useRef<HTMLDivElement>(null);

  // Parallax: the portrait drifts slower than the page, so the type separates
  // from it as you leave. Bounded, rAF-throttled, and off for reduced motion.
  useEffect(() => {
    const el = portrait.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        el.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={s.hero}>
      <div className={s.portraitWrap} ref={portrait}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.portrait}
          src={asset("/img/portrait-advocate.webp")}
          width={495}
          height={745}
          alt={`${person.name}, advocate and financial advisor, Bhubaneswar`}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className={s.scrim} />

      <div className={`shell ${s.inner}`}>
        <div className={s.meta}>
          <span className={s.metaLine} />
          <p className={s.metaText}>
            {brand.city} · {brand.tagline}
          </p>
        </div>

        <h1 className={s.headline}>
          <span className="linemask">
            <span>Money is</span>
          </span>
          <span className="linemask">
            <span style={{ ["--d" as string]: "90ms" }}>a question of</span>
          </span>
          <span className="linemask">
            <span className={s.headlineEmber} style={{ ["--d" as string]: "180ms" }}>
              whom you ask
            </span>
          </span>
        </h1>

        <div className={s.body}>
          <p className={`${s.sentence} reveal`} style={{ ["--d" as string]: "320ms" }}>
            <strong>{brand.name}</strong> advises families in {brand.city} on
            where their money goes — investments, insurance and tax under one
            roof, led by {person.name}, a practising lawyer.
          </p>

          <div className={`${s.actions} reveal`} style={{ ["--d" as string]: "420ms" }}>
            <a
              className="action action-solid"
              href={whatsappLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={15} />
              Free check-up
            </a>
            <SiteLink className="action" href="/investments/">
              Start with investments
              <ArrowUpRight size={14} />
            </SiteLink>
          </div>
        </div>
      </div>

      <div className={`shell ${s.figures} reveal`} style={{ ["--d" as string]: "520ms" }}>
        {figures.map((f) => (
          <div className={s.figure} key={f.label}>
            <span className={`${s.figureValue} num`}>
              <RollingNumber value={`${f.value}${f.suffix}`} />
            </span>
            <span className={s.figureLabel}>{f.label}</span>
          </div>
        ))}

        <span className={s.scrollCue}>
          Scroll
          <ArrowDown size={13} className={s.cueArrow} />
        </span>
      </div>
    </section>
  );
}
