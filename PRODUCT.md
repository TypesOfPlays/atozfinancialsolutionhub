# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js / React (App Router, TypeScript), configured with `output: "export"` so `npm run build` emits a self-contained static `out/` folder. Confirmed deploy target: it replaces the existing site at atozfinancialsolutionhub.com.

## Users

Primary: middle-income families in Bhubaneswar and wider Odisha, typically 30-55, who are deciding where to put savings and who to trust with them. They arrive from a WhatsApp share, a referral, or a search, usually on an Android phone. The job they are doing is vetting a person before handing over money — not comparison-shopping a product.

Secondary: existing clients returning for a policy review, a tax deadline, or a claim, who need contact details fast.

## Product Purpose

A site for the firm A to Z Financial Solution Hub, positioned investment-led as a mutual fund and investment advisor, with insurance and tax as supporting services. Success is a qualified enquiry: a WhatsApp message or form submission requesting a free financial check-up, or a join into one of the WhatsApp communities.

## Positioning

Santwana is a qualified Lawyer and Tax & GST Consultant who also distributes investments and insurance. The combination is the claim a neighbouring advisor cannot truthfully copy: legal training behind the financial advice, and one person covering investment, insurance, and tax rather than three disconnected agents. Stated mission is to empower 1000 families to achieve financial freedom.

## Operating Context

The business runs substantially through WhatsApp. Two live communities exist, each cited at 500+ members: a financial services community (financial health check-up, "Financial Thali", "Financial Kundli", policy review) and a health plan community. First contact is normally a phone call or WhatsApp message, not a form. The offered entry point is a free Financial Check-up, delivered as a "Financial Thali" and "Financial Kundli" analysis — the business's own named framing, which is real terminology and must be preserved, not translated away.

## Capabilities and Constraints

- Site scope: Home, plus one page each for Investments, Insurance, and Tax & Loans, plus About and Contact. A "how this works" process sequence and an FAQ were added at the client's request; calculators were explicitly declined.
- Investments is the lead service and outranks the other two in the information architecture.
- Lead capture is WhatsApp-primary with an email form service as fallback. Both were requested. No backend exists in this project.
- Language is English only.
- Content is carried over from the client's existing site at atozfinancialsolutionhub.com. The visual design of that site is explicitly an anti-reference and must not be reused.

Confirmed service inventory:

- Investments: mutual funds, SIP, SWP, RD; equity and ULIP; real estate and gold bonds; goal investing for education, marriage and retirement; fixed deposits and bonds.
- Insurance: life and health; vehicle (commercial and private); property, fire and stock; travel; cargo, marine and transport.
- Tax & Loans: individual tax filing (ITR), company tax filing, GST filing and consultation, portfolio management, personal and consumer loans.

## Brand Commitments

- The site belongs to the firm, A to Z Financial Solution Hub, not to an individual. This was reversed mid-build: it was first scoped as a personal brand, and the client corrected it because the result read as a personal portfolio. Santwana Mohapatra appears as founder inside the practice; the voice is "we".
- Her name is confirmed as Santwana Mohapatra against the business card and the santwanamohapatra.in domain. The existing live site spells it "Santwona"; the client confirmed the card is correct.
- The supplied A to Z logo is used as a mark in the header, footer, boot sequence and favicon.
- Credentials stated in words: qualified Lawyer, Tax & GST Consultant, POSP certified partner, 15+ years experience.
- Client reference site supplied for visual direction: nabilissa.com — taken for its qualities (chapter-structured narrative, near-monochrome restraint, oversized light-weight uppercase display type, editorial one-word anchors, scroll-driven reveal), never for its layout.

## Evidence on Hand

- Portrait photograph of Santwana Mohapatra at `assets/img/santwona.png` (1060x1484), full-body, advocate attire, outside the Bhubaneswar Bar Association building. This is the only photograph of the person and the single most important asset on the site.
- Existing logo mark at `assets/img/logo.png` (1024x1024), belonging to the A to Z firm brand.
- Contact facts, confirmed: mobile 8457090436 (+91 84570 90436); office 0674-3526719; email santwanamohapatra@gmail.com; located Bhubaneswar, Odisha, India. The existing site publishes a different email (santwona.mahapatra@gmail.com) and one supplied poster prints 8487090436; both are treated as errors in those sources.
- Claimed figures carried from the existing site: 1000+ families helped, 15+ years experience, 2-5% cashback on insurance products.

Explicit absences that future work must not fabricate:

- No client testimonials exist. The client instructed that none be invented and none be placeheld as fake quotes.
- No AMFI ARN, IRDAI POSP, or Bar Council registration numbers are to be published. The client instructed against including a registration/disclosure block. No number may be invented.
- Five insurers are named on the client's own poster and are shown as text, never as logos: IFFCO-TOKIO, Bajaj Allianz, The New India Assurance, TATA AIG, HDFC ERGO.
- No AMC partners were supplied and none are claimed.
- The "2-5% cashback on insurance" line is carried verbatim at the client's explicit instruction after the rebating restriction (Insurance Act s.41; AMFI rules) was raised with them.

## Product Principles

1. The person is the product. A visitor is deciding whether to trust Santwana, so the portrait, the credentials, and her voice outrank any feature grid.
2. Legal training is the differentiator and should be visible early, not buried in an About page.
3. Investments lead. Insurance and tax are proof of range, not co-headliners.
4. Never manufacture proof. Where testimonials or registration numbers would normally sit, use what is genuinely verifiable instead.
5. The phone is the real device and WhatsApp is the real channel. Contact must be one tap away from anywhere on the site.

## Accessibility & Inclusion

Audience skews older and mid-income on mid-range Android hardware. Body copy must stay comfortably legible against the dark canvas, tap targets generous, and the site must remain fully usable with motion reduced and on a slow connection.
