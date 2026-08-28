"use client";

import type { AnchorHTMLAttributes } from "react";
import { href as withBasePath } from "@/lib/site";

/**
 * Internal navigation, as a real document navigation rather than a client-side
 * route change.
 *
 * That is deliberate: it lets the browser run a native cross-document View
 * Transition (`@view-transition` in globals.css), which is what morphs a
 * service title on the home page into the heading of its own page. The built-in
 * Next/React support for client-side view transitions does not exist in this
 * version, and the hand-rolled equivalent cannot reliably wait for the incoming
 * page to render — this costs no JavaScript and degrades to an ordinary page
 * load everywhere it is unsupported.
 *
 * The click also flags the navigation as internal, so the opening sequence
 * replays on a genuine refresh but not when moving around the site.
 */
export default function SiteLink({
  href,
  children,
  ...rest
}: { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      href={withBasePath(href)}
      onClick={() => {
        try {
          sessionStorage.setItem("sm-internal-nav", "1");
        } catch {
          /* private mode — the sequence simply plays again, which is harmless */
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
