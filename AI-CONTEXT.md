# Project briefing prompt

Paste everything below the line into any AI assistant before asking it to work
on this site. It is written to be read cold, with no other context.

---

You are working on an existing, finished, deployed website. Read this brief
fully before proposing or changing anything.

## The project

Marketing website for **A to Z Financial Solution Hub**, a financial practice in
Bhubaneswar, Odisha, India, covering investments, insurance and tax. Founded and
led by **Santwana Mohapatra**, an advocate and Tax & GST consultant.

The site is for the **firm**, not the person. Santwana appears as founder inside
it and the voice is "we". It was briefly built as a personal-brand site and the
client corrected that — do not drift back.

- Repo: `https://github.com/TypesOfPlays/atozfinancialsolutionhub`
- Live: `https://typesofplays.github.io/atozfinancialsolutionhub/`
- Intended final home: `atozfinancialsolutionhub.com`

## Stack

Next.js 15.5.4 (App Router) · React 19.1.1 · TypeScript · CSS Modules.
No UI framework, no Tailwind, no CSS-in-JS, no state library.

`output: "export"` — a **fully static site**. `npm run build` emits `out/`,
plain HTML/CSS/JS, no server runtime. There is no backend, no database and no
API routes. Anything requiring a server is out of scope unless the host changes.

```
npm run dev     # http://localhost:3210
npm run build   # -> ./out
node serve-out.mjs   # serve ./out exactly as a static host would
node shot.mjs        # screenshot every page, desktop + mobile, into .impeccable/review/
node image-pipeline.mjs   # regenerate public/img from source-images/
```

**Never run `npm run build` while the dev server is running** — they share
`.next/` and the build corrupts the running dev server.

## Structure

```
app/            routes: / , /investments/ , /insurance/ , /tax-and-loans/ , /about/ , /contact/
components/     Hero, ServiceBlock, BootScreen, ChapterRail, EnquiryForm, FaqList,
                SipCurve, Marquee, RollingNumber, ConsultPopup, SiteLink, Icons,
                SiteHeader, SiteFooter, MotionGate, RevealObserver, ServicePage
lib/site.ts     ALL content and copy
public/img/     generated WebP (committed)
source-images/  originals (gitignored, local only)
```

## Rules that will bite you if you ignore them

1. **All content lives in `lib/site.ts`.** Brand, founder, phone, email,
   services, FAQs, process steps, partner insurers. Never hard-code copy into a
   component. Nothing in that file is invented — every fact came from the
   client's own material.

2. **Two path helpers exist and are mandatory.** The site can be served from a
   domain root *or* from a GitHub Pages sub-path, so:
   - `asset("/img/x.webp")` for every static file reference
   - `href("/about/")` for every internal link
   `basePath` does **not** rewrite plain `<img src>` or `<a href>` — only
   `next/link` and `next/image` did, and this project uses neither. Forgetting
   this caused a real bug where every link 404'd in production.

3. **Internal links use `<SiteLink>`, never `next/link`.** They are deliberately
   real document navigations, which is what allows native cross-document View
   Transitions. Next 15.5.4 has no `viewTransition` flag and React 19.1.1 does
   not export `ViewTransition`, so the client-side route-morph API is not
   available here.

4. **`lib/site.ts` must not export anything named `process`.** It shadows the
   Node global inside the module and silently breaks `process.env`. The steps
   array is called `steps` for exactly this reason.

5. **Content is visible by default; motion is an enhancement.** A pre-paint
   script sets `html[data-motion="on"]`. With no JavaScript, or reduced motion,
   nothing is ever hidden and the page reads as a complete static document.
   Never write a reveal that leaves content invisible if JS fails.

## Design system

Read `DESIGN.md` — it is accurate and recorded from the built site.

- **Ink ground `#0b0b0c`**, warm stone text `#a89689`, both sampled from the one
  real photograph of the founder. Single accent: **jade `#3fb183`**.
  `--alert #d4674f` is for error states only — a green error reads as success.
- Sections alternate ink and a **paper ground** (`.on-paper`), which re-points
  the same tokens, including a darkened jade that still clears contrast on light.
- **Display: Jost 200/300**, uppercase, tracking to `-0.055em`, huge —
  the hero and service titles run to ~8rem and are the layout, not text in a box.
  **Body: Archivo.**
- **There are no cards anywhere.** Structure is hairline rules, scale and space.
- The hero headline is capped by viewport *height* as well as width so the hero
  always fits one screen.

Hard rules: no cards, no second accent colour, no kicker/eyebrow above a
heading, and every claim traces to `lib/site.ts`.

## Audience constraint

Families in Odisha, mostly opening this from a WhatsApp link **on a mid-range
Android phone**. Performance and legibility beat cleverness. Anything that risks
jank on a cheap phone is desktop-only or dropped.

## Known state and open items

- **Enquiry forms**: WhatsApp deep link (works with no setup) plus an email
  fallback via Web3Forms. The email path needs `NEXT_PUBLIC_WEB3FORMS_KEY`,
  which is **not yet set** — without it the email button tells the visitor to
  use WhatsApp instead. It is read at build time, so setting it requires a
  rebuild. Note the key must deliver to the client's inbox, not the developer's.
- The three service photographs are **licensed stock** (Unsplash), graded to
  greyscale. Replace with the client's own photography when it exists.
- The client's live legacy site spells the founder "Santwona"; the business card
  and her domain say **"Santwana"**, which is what this site uses.
- The site advertises "2–5% cashback on insurance", carried over at the client's
  explicit instruction after the rebating restriction (Insurance Act s.41, AMFI
  rules) was raised with them. Do not remove it unilaterally; do not amplify it.

## How to work on it

Verify, do not assume. There is a screenshot harness (`shot.mjs`) and a static
server (`serve-out.mjs`) — use them. When changing anything that ships to
production, check the built output in `out/`, not just the dev server, and check
both the root-path and sub-path builds if you touch links or assets.
