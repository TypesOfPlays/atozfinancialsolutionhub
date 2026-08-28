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

## Deploying to Netlify (alternative host)

`netlify.toml` is committed, so **Add new site → Import an existing project**
and point it at this repo — build command and publish directory are already
set. Serves from the domain root, so no base path is needed.

Add `NEXT_PUBLIC_WEB3FORMS_KEY` under Site configuration → Environment
variables.

## Deploying to GitHub Pages

The repo has a workflow at `.github/workflows/deploy.yml` that builds and
publishes on every push to `main`.

**One manual step is required first, once:**

> GitHub repo → **Settings** → **Pages** → *Build and deployment* →
> **Source: GitHub Actions**

The workflow cannot do this itself — the default workflow token is refused with
`Resource not accessible by integration` when it tries to create the Pages site.
After flipping that switch, re-run the failed workflow (Actions tab → latest run
→ *Re-run all jobs*) and the site publishes to:

    https://typesofplays.github.io/atozfinancialsolutionhub/

### Using the real domain instead

The build is base-path aware. To serve from `atozfinancialsolutionhub.com`:

1. In `.github/workflows/deploy.yml`, set `NEXT_PUBLIC_BASE_PATH: ""` and
   `NEXT_PUBLIC_SITE_URL: https://www.atozfinancialsolutionhub.com`.
2. Add a file `public/CNAME` containing `www.atozfinancialsolutionhub.com`.
3. Point the domain's DNS at GitHub Pages, and set the custom domain under
   Settings → Pages.

Every asset URL goes through `asset()` in `lib/site.ts`, so both modes work
without touching any component.

### Email key in CI

The email fallback needs `NEXT_PUBLIC_WEB3FORMS_KEY`. Add it as a repository
secret named `WEB3FORMS_KEY` (Settings → Secrets and variables → Actions); the
workflow already reads it. Without it, forms still work via WhatsApp.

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

### Getting the key

1. Go to **https://web3forms.com** and click *Create your Form*.
2. Enter the inbox that should receive enquiries —
   `santwanamohapatra@gmail.com` — and verify it. There is no account or
   password to manage; the access key arrives by email.
3. Free forever: **250 submissions a month**, no card. Submissions are also
   stored on their dashboard for 30 days.

### Where to put it

The key is read at **build time**, so it must be set wherever the site is built
and the site rebuilt afterwards — restarting the dev server is not enough.

| Where | How |
|---|---|
| Local dev | Paste it into `.env.local` (already created, gitignored) |
| Netlify | Site configuration → Environment variables → `NEXT_PUBLIC_WEB3FORMS_KEY` |
| GitHub Actions | Settings → Secrets and variables → Actions → new secret named `WEB3FORMS_KEY` |

The `NEXT_PUBLIC_` prefix means the key ships inside the browser bundle and is
publicly readable. That is how Web3Forms is designed — the key only permits
sending to that one inbox, it cannot read anything. The form also carries a
hidden honeypot field to catch bots.

**Without the key nothing silently fails:** the email button shows a message
telling the visitor to use WhatsApp or write directly.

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
