"use client";

import { useEffect, useRef, useState } from "react";
import SiteLink from "@/components/SiteLink";
import s from "./ServiceBlock.module.css";
import { ArrowRight } from "./Icons";
import { TurnedLine } from "./Turn";
import { asset, type Service } from "@/lib/site";

/**
 * One service, one screen. The photograph is wiped open from its outer edge
 * while the type rises in a staggered sequence behind it, so image and words
 * arrive on separate timings rather than together.
 *
 * `flip` mirrors the composition; alternating it down the page is what stops
 * three consecutive blocks reading as a list.
 */
export default function ServiceBlock({
  service,
  index,
  flip = false,
  paper = false,
}: {
  service: Service;
  index: number;
  flip?: boolean;
  paper?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      document.documentElement.getAttribute("data-motion") !== "on" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.22 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const figure = (
    <figure className={s.figure}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className={s.img}
        src={asset(`/img/${service.image}.webp`)}
        srcSet={`${asset(`/img/${service.image}@720.webp`)} 720w, ${asset(`/img/${service.image}.webp`)} 1200w`}
        sizes="(max-width: 900px) 100vw, 50vw"
        width={1200}
        height={900}
        alt=""
        loading={index === 0 ? "eager" : "lazy"}
        decoding="async"
      />
    </figure>
  );

  const body = (
    <div className={s.body}>
      <div className={s.meta}>
        <span className={s.rule} />
        <span className={s.numeral}>[{String(index + 1).padStart(2, "0")}]</span>
      </div>

      <div className={s.stagger}>
        {/* Split into characters so the title assembles letter by letter
            against the photo wipe. One transform per character, no JS per
            frame — it stays cheap on a mid-range phone. */}
        <h2
          className={s.title}
          aria-label={service.title}
          style={{ viewTransitionName: `title-${service.key}` }}
        >
          <span className={s.titleMask} aria-hidden="true">
            {[...service.title].map((ch, c) =>
              ch === " " ? (
                <span className={s.titleSpace} key={c} />
              ) : (
                <span
                  className={s.char}
                  key={c}
                  style={{ ["--c" as string]: `${c * 42}ms` }}
                >
                  {ch}
                </span>
              )
            )}
          </span>
        </h2>
        <p className={s.hook}>
          <TurnedLine text={service.hook} emphasis={service.emphasis} />
        </p>
        <ul className={s.items}>
          {service.items.slice(0, 4).map((it) => (
            <li className={s.item} key={it.name}>
              {it.name}
            </li>
          ))}
        </ul>
        <SiteLink className={s.go} href={service.href}>
          See everything covered
          <ArrowRight size={14} />
        </SiteLink>
      </div>
    </div>
  );

  return (
    <section
      ref={ref}
      className={[
        s.block,
        shown ? s.in : "",
        flip ? s.flip : "",
        paper ? "on-paper" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={`svc-${service.key}`}
      id={service.key}
    >
      <span id={`svc-${service.key}`} className="sr">
        {service.title}
      </span>
      {flip ? (
        <>
          {figure}
          {body}
        </>
      ) : (
        <>
          {body}
          {figure}
        </>
      )}
    </section>
  );
}
