# Design

Recorded from the built site, not from intentions. If the code and this file
disagree, the code is right and this file is stale.

## The idea

**A to Z Financial Solution Hub**, told in as few screens as possible. The firm
leads; its founder, Santwana Mohapatra, is the evidence rather than the brand.

The home page was originally a long chaptered dossier (~12 screens). The client
reported that nobody scrolls it, so it is now **hero → three services → one
action**, about half the length, with the booking form on the page rather than a
click away. Nothing was deleted: the FAQ moved to Contact, the four-step process
and the differentiators moved to About, and the SIP curve lives on Investments. It refuses the Indian financial-advisor default — stock
handshake photography, blue gradient tiles, three icon cards, a counter strip —
and equally refuses the sterile fintech grid.

Direction pinned by the client's reference, `nabilissa.com`, taken for its
qualities only: chapter-structured narrative, near-monochrome restraint,
oversized light-weight uppercase display, one-word anchors, scroll-driven
reveal. No layout was copied.

## Colour

Ground and neutrals are **sampled from the one real photograph** — her advocate
blacks and the warm stone of the Bar Association steps. The accent is **jade**,
chosen by the client, and it is the only colour on the page. It also happens to
echo the green already inside the A to Z logo mark.

Because the source photographs carry the old branding's gold, the hero's gold
burst is knocked out by a targeted radial overlay rather than by desaturating the
whole frame — an earlier pass drained the images grey, which was wrong. The
photographs keep their real colour.

| Token | Value | Role |
|---|---|---|
| `--ink` | `#0b0b0c` | The ground, everywhere |
| `--ink-raised` | `#111112` | Select menus, rare raised surfaces |
| `--ink-deep` | `#060607` | Text on ember fills |
| `--paper` | `#f2eee7` | Inverted fills |
| `--text` | `#e8e3db` | Primary text |
| `--text-muted` | `#a89689` | Body copy — 6.9:1 on ink |
| `--text-faint` | `#7d7069` | Labels, captions, axis ticks |
| `--ember` | `#3fb183` | The single accent — 7.3:1 on ink |
| `--ember-deep` | `#2b8a64` | Deeper accent |
| `--ember-wash` | `rgba(63,177,131,0.09)` | Hover fields |
| `--alert` | `#d4674f` | Errors only — never the accent, since a green error reads as success |
| `--rule` / `--rule-strong` / `--rule-faint` | stone at 0.20 / 0.38 / 0.10 | All structure |

Strategy is **restrained**: neutrals plus one accent. The accent is never
decorative — it marks the current chapter, the primary action, the sequence
numerals, and the value curve.

## Type

- **Display — Jost**, weight 200/300, uppercase, `letter-spacing: -0.035em`,
  `line-height` 0.84–0.96. Every heading, every numeral, every service title.
  Chosen as the closest obtainable face to the reference's Gotham Thin.
- **Body — Archivo**, 400/500/600. Body copy at `1.0625rem` / 1.72, which is
  deliberately generous for an audience that skews older on mid-range phones.
- **One wide-tracked voice** (`.label`, chapter marks, field labels, buttons):
  `0.625–0.6875rem`, weight 500, `letter-spacing: 0.2–0.28em`, uppercase.
- Display caps at `6rem`. Body measure capped at `68ch`, leads at `58ch`.
- `.num` applies tabular lining figures to every phone number, rupee amount and
  axis tick.

## The service blocks

The three services carry the home page. Each is one near-full-screen block with
a full-bleed photograph on one side and the title at the largest size on the
page on the other. Side and ground **alternate** — ink, paper, ink — which is
what stops three consecutive blocks reading as a list.

Each block choreographs on entry rather than fading: the photograph is wiped
open from its outer edge, a rule draws under the numeral, and the type rises in
a five-step stagger. Image and words arrive on separate timings.

## Structure

**There are no cards anywhere.** The structural primitive is the
hairline-ruled register: `.register` / `.registerRow`, a two-column grid of name
and note separated by `--rule-faint`. Rules, space and scale carry hierarchy.

- `.shell` — 1560px max, `--gutter` of `clamp(1.25rem, 5vw, 5.5rem)`
- `.band` — vertical section rhythm, `clamp(3.75rem, 11vw, 10.5rem)`
- `.band-head` — always more space above a heading than below it

## Motion

One authored system, armed by a pre-paint script that sets
`html[data-motion="on"]`. **Without JavaScript, or with reduced motion, nothing
is ever hidden** — the site reads as a complete static document.

1. **Boot sequence** (home only) — the logo mark rises, then "A TO Z"
   letterspaces open character by character over a hairline rule that draws left
   to right, then the panel lifts. **Plays on every load.** Dismissible by tap or
   key with no visible control, and suppressed before first paint for
   reduced-motion visitors.
2. **Line-mask reveal** (`.linemask`) — display lines rise from behind their own
   overflow box with a 2.2° lean that settles to flat, so type reads as being set
   rather than slid. Applied to every major heading. The signature entrance.
3. **Settle** (`.reveal`) — 26px rise, 6px blur to focus, staggered by `--d`.
   Elements settle once and are then unobserved.
4. **Chapter rail** — the active chapter's rule extends from 18px to 40px.
   Position is legible from the rule alone.
5. **Parallax** — the hero portrait drifts at 0.16× scroll, rAF-throttled and
   bounded to one viewport.
6. **Action fill** — the ember rises from the baseline on hover. One gesture,
   shared by every button on the site.
7. **Marquee** — horizontal passages between chapters, duplicated run translated
   exactly -50%, paused on hover.
8. **Sticky plate stack** — the three services are `position: sticky` plates with
   staggered top offsets that stack under the header as you scroll, each with an
   opaque ground so the stack reads. The outgoing plate dims and recedes via
   `animation-timeline: view()`, behind an `@supports` guard; without support the
   stack still works, just without the falloff.
9. **Parallax columns** — `Parallax` drifts a column against the scroll so it
   overlaps and outpaces its neighbour. Transform-only, rAF-throttled, disabled
   below 980px and under reduced motion.

Easing is `cubic-bezier(0.16, 1, 0.3, 1)` throughout.

## Logo

The supplied logo is flattened onto opaque white, so `image-pipeline.mjs` knocks
the white out to alpha with a soft luminance ramp and crops to the **graphic
only** — the logo's own "A to Z" lettering would duplicate the site's wordmark and
its grey subtitle is illegible on ink. The mark appears in the header lockup, the
footer, the boot sequence, and as the favicon (`app/icon.png`, composited on ink).

## The gallery

`content/gallery.json` drives an optional media section that Santwana edits
herself. Video is never uploaded — she pastes a YouTube or Vimeo link and
`lib/video.ts` parses every URL shape those sites hand out. Nothing loads from
a video host until a visitor clicks: the tile shows a poster frame and only
then swaps in the iframe.

**When the list is empty the entire section renders nothing** — the site never
shows a hollow "coming soon" block.

## Imagery

Two kinds. The portraits are cut from the client's promotional posters, whose
navy-and-gold artwork is discarded. The three service photographs are licensed
stock (Unsplash Licence), graded hard — greyscale, contrast lifted, cooled —
so three photographs by three photographers read as one body of work and never
compete with the jade.

Stock was chosen on judgement, not just relevance: no downward-trending charts
on an investments page, no crypto screens for a mutual-fund practice, and no
country-specific paperwork, since a US tax form on an Indian site is a lie a
sharp visitor would catch. Sources live in `source-images/` and never
ship. `image-pipeline.mjs` produces WebP at two widths into `public/img/`.

Photographs are never framed. They are **dissolved into the ground** — the hero
uses ink-coloured gradient overlays (exact against a flat ground, and unlike
`mask-composite`, they never fail to render); the full-length portraits use a
bottom `mask-image` fade. Grading keeps the photographs at full colour
(`saturate(0.92–1.04)`); only the hero's gold burst is suppressed, and only where
it actually sits.

## Browser surfaces

Themed, not left to the browser: selection, caret, `accent-color`, scrollbar
track and thumb, focus rings (2px ember, 3px offset), link underline offset
(0.28em), and tabular numerals.

## Icons

Authored SVG on a 24×24 grid, 1.25 stroke, round caps and joins. No icon font,
no emoji. The WhatsApp brand glyph is the one solid mark and sits outside the
stroke system by nature.

## Rules for future work

1. Never introduce a card. If something needs grouping, it needs a rule.
2. Never add a second accent colour. `--alert` is a functional signal for error
   states, not a palette expansion.
3. Never place a kicker above a heading. Chapter marks live in the rail, where
   they carry position information, not above headings as decoration.
4. Content is visible by default; motion is an enhancement that must be able to
   fail.
5. Every claim on the site traces to `lib/site.ts`. Nothing is invented there.
