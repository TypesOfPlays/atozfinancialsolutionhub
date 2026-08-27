"use client";

import { useEffect, useState } from "react";
import s from "./ChapterRail.module.css";

export interface Chapter {
  id: string;
  numeral: string;
  name: string;
}

/**
 * The site's signature interaction. Not decoration: it reports where you are in
 * a long page and moves you between chapters. The active rule extends, so
 * position is legible from the rule alone without reading a word.
 */
export default function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState<string>(chapters[0]?.id ?? "");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const update = () => {
      // The chapter that owns the upper third of the viewport is the current one.
      const line = window.innerHeight * 0.34;
      let current = sections[0].id;
      for (const el of sections) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      setActive(current);
      setVisible(window.scrollY > window.innerHeight * 0.65);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav
      className={`${s.rail} ${visible ? s.railVisible : ""}`}
      aria-label="Chapters"
    >
      {chapters.map((c) => {
        const isActive = c.id === active;
        return (
          <button
            key={c.id}
            type="button"
            className={`${s.item} ${isActive ? s.itemActive : ""}`}
            onClick={() => go(c.id)}
            aria-current={isActive ? "true" : undefined}
          >
            <span className={s.name}>{c.name}</span>
            <span className={s.tick} />
            <span className={s.numeral}>{c.numeral}</span>
          </button>
        );
      })}
    </nav>
  );
}
