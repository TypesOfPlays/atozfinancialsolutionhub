# A to Z Financial Solution Hub — website

Site for a Bhubaneswar financial practice covering investments, insurance and
tax, founded and led by Santwana Mohapatra. Next.js 15, static export, no
backend.

- `PRODUCT.md` — the product record: who it's for, what's confirmed, what must
  never be invented.
- `DESIGN.md` — the design system as built.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3210.

**Do not run `npm run build` while the dev server is running.** They share
`.next/` and the build will corrupt the running dev server. Stop dev first.

## Building for the client

```bash
npm run build
```

This writes a completely self-contained `out/` folder — plain HTML, CSS, JS and
images with no server runtime. Upload the *contents* of `out/` to any host:
Hostinger, cPanel, Netlify, Vercel, GitHub Pages. Nothing else is needed.

To preview exactly what the host will serve:

```bash
node serve-out.mjs
```

## Where the content lives

**Every fact on the site comes from `lib/site.ts`.** The firm name and tagline
live in `brand`; the founder's name and credentials live in `person`. Phone,
email, services, FAQs, the four process steps, partner insurers and the WhatsApp
community descriptions are all there too. Edit that one file and the whole site
updates. Nothing is hard-coded in the pages.

## Images

Original files are in `source-images/` and are **not** published. The site loads
WebP generated from them:

```bash
node image-pipeline.mjs
```

The pipeline also processes the logo: the supplied file is flattened onto opaque
white, so it knocks the white out to transparency and crops to the graphic, then
writes `logo-mark.webp`, `logo-full.webp` and the favicon at `app/icon.png`.

Add new photography to `source-images/`, add an entry to the `ASSETS` map in
`image-pipeline.mjs`, and re-run. The two hero portraits are crops taken from
the client's promotional posters — the poster artwork itself is deliberately
unused, since its navy-and-gold styling conflicts with the site.

## Enquiry forms

Every form offers two routes, as requested:

1. **WhatsApp** — composes a pre-filled message to +91 84570 90436 and opens it.
   Works with no configuration at all. This is the primary path.
2. **Email** — posts to Web3Forms. This needs a free access key:

   Copy `.env.local.example` to `.env.local` and fill in:

   ```
   NEXT_PUBLIC_WEB3FORMS_KEY=your-key-here
   ```

   Get one at https://web3forms.com — it is free, and the key is public by
   design. Point it at `santwanamohapatra@gmail.com`.

   **Without the key the email button shows a clear message telling the visitor
   to use WhatsApp instead.** Nothing silently fails, but do set it up.

## Before launch — client to confirm

0. **Brand.** The site is branded to the firm, **A to Z Financial Solution Hub**,
   with Santwana Mohapatra credited as founder throughout. It was briefly built
   as a personal-brand site and was corrected.
1. **Name spelling.** The site uses **Santwana Mohapatra**, matching the business
   card and the `santwanamohapatra.in` domain. The current live site at
   atozfinancialsolutionhub.com spells it "Santwona" — one of the two is wrong
   and it should be fixed in both places.
2. **Email.** The site uses `santwanamohapatra@gmail.com` from the business card.
   The old site publishes `santwona.mahapatra@gmail.com`. Confirm which inbox is
   actually monitored.
3. **Phone.** `8457090436` is used throughout, confirmed by the business card and
   two posters. The retirement poster prints `8487090436` — that appears to be a
   typo in the poster and should be corrected there.
4. **Web3Forms key** (above), so email enquiries are not lost.
5. **The 2–5% cashback claim.** Carried across verbatim from the existing site at
   the client's instruction. Advertising a rebate of premium or commission is
   restricted for insurance intermediaries in India under Section 41 of the
   Insurance Act, and AMFI similarly bars rebating for mutual fund distributors.
   This was flagged and the client chose to keep it. Worth a compliance opinion.
6. **More photography.** The site currently runs on three images cut from two
   posters. A studio headshot, a working shot, and an office exterior would each
   have a slot ready for them.

## Structure

```
app/            routes — home, 3 service pages, about, contact
components/     Hero, BootScreen, ChapterRail, SipCurve, EnquiryForm, FaqList…
lib/site.ts     all content
public/img/     generated WebP (published)
source-images/  originals (not published)
```
