import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Archivo } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import MotionGate from "@/components/MotionGate";
import ConsultPopup from "@/components/ConsultPopup";
import { brand, person, contact, SITE_URL } from "@/lib/site";

const display = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${brand.name} — ${brand.tagline} | Bhubaneswar`,
    template: `%s — ${brand.name}`,
  },
  description:
    "A to Z Financial Solution Hub advises Odisha families on mutual funds, SIPs, insurance and tax from Bhubaneswar. Founded by Santwana Mohapatra, Advocate and Tax & GST Consultant. 15+ years, 1000+ families.",
  keywords: [
    "mutual fund advisor Bhubaneswar",
    "SIP investment Odisha",
    "financial advisor Bhubaneswar",
    "GST consultant Bhubaneswar",
    "insurance POSP Odisha",
    "A to Z Financial Solution Hub",
    "Santwana Mohapatra",
  ],
  openGraph: {
    type: "website",
    title: `${brand.name} — ${brand.tagline}`,
    description:
      "Investments, insurance and tax for Odisha families, under one roof. The first conversation is free.",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0a08",
  width: "device-width",
  initialScale: 1,
};

/**
 * Direction contract. Emitted as a real HTML comment so it survives the
 * production build and can be audited against the render.
 */
const CONTRACT = `
IMPECCABLE DIRECTION CONTRACT — seed: pinned-brief (client reference: nabilissa.com)

THESIS: A financial practice told as a chaptered dossier, not a services
catalogue — the firm leads, its founder is the evidence. Refuses the Indian financial-advisor default — stock handshake
photography, blue gradient tiles, three icon cards, a counter strip — and refuses
its opposite, the sterile fintech grid.

OWN-WORLD: Ink ground and neutrals sampled from the single real photograph —
advocate black #0B0B0C, warm stone #A89689 — against a jade signal #3FB183, the
only colour on the page; photographs are graded to near-monochrome so nothing
competes with it. Jost 200 uppercase display, tight tracking, Archivo body. No
cards anywhere; content sits on hairline-ruled registers. Rules, space and scale
carry structure — never containers.

STORY: A family in Bhubaneswar deciding who to trust with their savings meets the
practice, sees that it is led by a lawyer as well as an advisor, understands that
investment, insurance and tax sit under one roof, and reaches WhatsApp.

FIRST VIEWPORT: Full-bleed ink. Her portrait bottom-anchored right, masked so the
sandstone glow behind her dissolves into the ground. Left, an oversized three-line
uppercase headline under a wide-tracked name rule; below it one sentence and two
actions, WhatsApp primary. Chapter rail pinned to the right edge on desktop.

FORM: Chaptered editorial dossier — pinned by the client's reference, which beats
the concept roll under this skill's rules.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, and DESIGN.md
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    name: brand.name,
    description:
      "Investment, insurance and tax advisory for families in Bhubaneswar and Odisha.",
    founder: { "@type": "Person", name: person.name },
    areaServed: "Odisha, India",
    telephone: `+91${contact.mobile}`,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: person.city,
      addressRegion: "Odisha",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body>
        <div hidden dangerouslySetInnerHTML={{ __html: `<!--${CONTRACT}-->` }} />
        <MotionGate />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ConsultPopup />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
