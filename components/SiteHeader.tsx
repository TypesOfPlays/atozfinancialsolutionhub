"use client";

import { useEffect, useState } from "react";
import SiteLink from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import s from "./SiteHeader.module.css";
import { Menu, Close, Phone, WhatsApp, Mail } from "./Icons";
import { nav, brand, contact, whatsappLink,
  asset,
} from "@/lib/site";

import { DEFAULT_WA_MESSAGE as HELLO } from "@/lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [settled, setSettled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSettled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock the page behind the drawer, and let Escape out.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <header className={s.header}>
        <div className={`${s.pill} ${settled ? s.settled : ""}`}>
          <SiteLink href="/" className={s.mark} aria-label={`${brand.name}, home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={s.markLogo}
              src={asset("/img/logo-mark.webp")}
              width={550}
              height={405}
              alt=""
              aria-hidden="true"
            />
            <span className={s.markText}>
              <span className={s.markName}>{brand.lineOne}</span>
              <span className={s.markRole}>{brand.lineTwo}</span>
            </span>
          </SiteLink>

          <nav className={s.nav} aria-label="Primary">
            {nav.map((item) => (
              <SiteLink
                key={item.href}
                href={item.href}
                className={`${s.navLink} ${isActive(item.href) ? s.navLinkActive : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </SiteLink>
            ))}
          </nav>

          <div className={s.right}>
            <a
              className={`action action-primary ${s.headerAction}`}
              href={whatsappLink(HELLO)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={14} />
              <span>Talk to us</span>
            </a>
            <button
              type="button"
              className={s.burger}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`${s.drawer} ${open ? s.drawerOpen : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        <div className={s.drawerTop}>
          <span className={s.mark}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={s.markLogo}
              src={asset("/img/logo-mark.webp")}
              width={550}
              height={405}
              alt=""
              aria-hidden="true"
            />
            <span className={s.markText}>
              <span className={s.markName}>{brand.lineOne}</span>
              <span className={s.markRole}>{brand.lineTwo}</span>
            </span>
          </span>
          <button
            type="button"
            className={s.burger}
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <Close size={20} />
          </button>
        </div>

        <nav className={s.drawerNav} aria-label="Mobile">
          {nav.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              className={`${s.drawerLink} ${isActive(item.href) ? s.drawerLinkActive : ""}`}
            >
              {item.label}
            </SiteLink>
          ))}
        </nav>

        <div className={s.drawerFoot}>
          <a className={s.drawerContact} href={contact.mobileHref}>
            <Phone size={16} />
            <span className="num">{contact.mobile}</span>
          </a>
          <a className={s.drawerContact} href={contact.emailHref}>
            <Mail size={16} />
            {contact.email}
          </a>
        </div>
      </div>

      {/* Always-reachable contact on phones, where this site is actually read. */}
      <div className={s.callRail}>
        <a className={s.callRailItem} href={contact.mobileHref}>
          <Phone size={15} />
          Call
        </a>
        <a
          className={s.callRailItem}
          href={whatsappLink(HELLO)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsApp size={15} />
          WhatsApp
        </a>
      </div>
    </>
  );
}
