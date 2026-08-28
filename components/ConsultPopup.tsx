"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import s from "./ConsultPopup.module.css";
import { Close, WhatsApp, Phone } from "./Icons";
import { contact, whatsappLink, checkup } from "@/lib/site";

const DELAY = 12_000;
const SEEN_KEY = "sm-consult-seen";

const MESSAGE =
  "Hello, I'd like to book the free financial check-up.";

/**
 * A single, quiet offer of the free consultation.
 *
 * Every decision here is about not being the popup people hate:
 *
 * - it is a corner panel, never a screen-blocking modal, so it can be ignored;
 * - once dismissed it is remembered in localStorage and never returns, rather
 *   than reappearing every visit;
 * - it appears on the home page only, and is cancelled once the visitor has
 *   scrolled to the booking form — someone already converting should not be
 *   interrupted to be asked to convert;
 * - closing works from the button, Escape, or acting on it;
 * - it never steals focus. It is announced politely and left alone.
 */
export default function ConsultPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const timer = useRef<number | null>(null);
  const reachedForm = useRef(false);

  const dismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* private mode — it may appear once more next visit, which is acceptable */
    }
  };

  useEffect(() => {
    // Home page only. Deeper pages mean the visitor is already engaged, and
    // every page already carries the contact actions.
    const path = (pathname || "/").replace(/\/+$/, "") || "/";
    if (path !== "/") return;
    try {
      if (localStorage.getItem(SEEN_KEY) === "1") return;
    } catch {
      /* storage unavailable — fall through and show it once */
    }

    // If they scroll to the booking section themselves, cancel it entirely.
    const watchForm = () => {
      const el = document.getElementById("talk");
      if (!el) return;
      if (el.getBoundingClientRect().top < window.innerHeight) {
        reachedForm.current = true;
        if (timer.current) window.clearTimeout(timer.current);
        window.removeEventListener("scroll", watchForm);
      }
    };
    window.addEventListener("scroll", watchForm, { passive: true });
    watchForm();

    timer.current = window.setTimeout(() => {
      if (!reachedForm.current) setOpen(true);
    }, DELAY);

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
      window.removeEventListener("scroll", watchForm);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <aside
      className={`${s.panel} ${open ? s.open : ""}`}
      role="complementary"
      aria-label="Free financial check-up"
      aria-hidden={!open}
      inert={!open}
    >
      <div className={s.head}>
        <p className={s.label}>Free · No obligation</p>
        <button
          type="button"
          className={s.close}
          onClick={dismiss}
          aria-label="Close"
        >
          <Close size={17} />
        </button>
      </div>

      <h2 className={s.title}>{checkup.title}</h2>
      <p className={s.note}>
        A look at everything you already hold — investments, cover, tax — so you
        leave knowing where you stand. It costs nothing and commits you to
        nothing.
      </p>

      <div className={s.actions}>
        <a
          className={`action action-solid ${s.panelAction}`}
          href={whatsappLink(MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={dismiss}
        >
          <WhatsApp size={14} />
          Book it
        </a>
        <a
          className={`action ${s.panelAction}`}
          href={contact.mobileHref}
          onClick={dismiss}
        >
          <Phone size={14} />
          Call
        </a>
      </div>
    </aside>
  );
}
