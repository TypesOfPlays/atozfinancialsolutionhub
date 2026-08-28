/**
 * Single source of content truth.
 *
 * Every fact here is carried from the client's existing site, from the business
 * card and posters they supplied, or confirmed directly in the brief. Nothing is
 * invented. If a number does not appear in this file, it does not appear on the
 * site.
 *
 * Name, email and phone were confirmed against the business card and the
 * santwanamohapatra.in domain after the live site was found to disagree.
 */

/** The firm. This site belongs to the practice, not to one person. */
export const brand = {
  name: "A to Z Financial Solution Hub",
  lineOne: "A to Z",
  lineTwo: "Financial Solution Hub",
  tagline: "Insurance, Investments & Tax",
  city: "Bhubaneswar",
  region: "Odisha, India",
} as const;

/** The founder, who appears inside the practice rather than as the brand. */
export const person = {
  name: "Santwana Mohapatra",
  shortName: "Santwana",
  role: "Founder · Financial Advisor & Legal Consultant",
  city: "Bhubaneswar",
  region: "Odisha, India",
  practice: "A to Z Financial Solution Hub",
  credentials: [
    "Qualified Lawyer",
    "Tax & GST Consultant",
    "POSP Certified Partner",
    "15+ Years Experience",
  ],
  /** From the business card. */
  values: ["Trust", "Integrity", "Commitment"],
} as const;

export const contact = {
  mobile: "8457090436",
  mobileDisplay: "+91 84570 90436",
  mobileHref: "tel:+918457090436",
  office: "0674-3526719",
  officeHref: "tel:+916743526719",
  email: "santwanamohapatra@gmail.com",
  emailHref: "mailto:santwanamohapatra@gmail.com",
  whatsapp: "918457090436",
  location: "Bhubaneswar, Odisha, India",
} as const;

/** Builds a WhatsApp deep link with a pre-composed message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WA_MESSAGE = `Hello, I found the A to Z Financial Solution Hub website and I'd like to book a free financial check-up.`;

export const figures = [
  { value: "1000", suffix: "+", label: "families on the way to financial freedom" },
  { value: "15", suffix: "+", label: "years advising in Bhubaneswar" },
  { value: "5", suffix: "", label: "insurers placed across" },
] as const;

/** Named on the client's own insurance poster. Shown as text, not logos. */
export const partners = [
  "IFFCO-TOKIO",
  "Bajaj Allianz",
  "The New India Assurance",
  "TATA AIG",
  "HDFC ERGO",
] as const;

export type ServiceKey = "investments" | "insurance" | "tax-and-loans";

export interface Service {
  key: ServiceKey;
  href: string;
  chapter: string;
  title: string;
  /** Basename in public/img — licensed stock, graded to the palette. */
  image: string;
  /** The one line that has to land on the home page. */
  hook: string;
  /** The phrase inside `hook` set in jade italic and underscored. */
  emphasis: string;
  /** The one-line answer to "what is this". */
  standfirst: string;
  body: string[];
  items: { name: string; note: string }[];
  firstMeeting: string[];
}

export const services: Service[] = [
  {
    key: "investments",
    href: "/investments/",
    chapter: "I",
    title: "Investments",
    image: "service-investments",
    hook: "A goal you can name, and a monthly figure you can actually sustain.",
    emphasis: "you can actually sustain",
    standfirst:
      "Mutual funds, SIPs and long-horizon planning built around a goal you can name — a degree, a wedding, a retirement — rather than around a product.",
    body: [
      "Most people are sold a fund. Very few are asked what the money is for. The work here starts the other way round: the goal first, the horizon second, the instrument last.",
      "That means a monthly SIP sized to what you can actually sustain through a bad year, not the number that looks impressive on the day you sign. It means knowing which of your investments you are allowed to touch and which you are not. And it means someone reviewing the whole thing with you when markets move, instead of leaving you to work it out alone.",
    ],
    items: [
      { name: "Mutual Funds", note: "Selected against your goal and horizon, not last year's returns." },
      { name: "SIP, SWP & RD", note: "Monthly investing in, monthly withdrawals out, sized to real cash flow." },
      { name: "Equity & ULIP", note: "Direct market exposure, and the insurance-linked route where it genuinely fits." },
      { name: "Real Estate & Gold Bonds", note: "The assets Indian families already trust, held in efficient form." },
      { name: "Fixed Deposits & Bonds", note: "The stable floor underneath everything riskier." },
      { name: "Goal Investing", note: "Education, marriage and retirement, each with its own plan and date." },
    ],
    firstMeeting: [
      "What each pot of money is for, and when you need it",
      "What you already hold, and what it is actually costing you",
      "A monthly figure you can sustain through a bad year",
    ],
  },
  {
    key: "insurance",
    href: "/insurance/",
    chapter: "II",
    title: "Insurance",
    image: "service-insurance",
    hook: "Read for the exclusions before you sign, and answered on the day you claim.",
    emphasis: "on the day you claim",
    standfirst:
      "Life, health, vehicle, property and transit cover placed as a POSP partner across leading insurers — with the claim, not the sale, treated as the real event.",
    body: [
      "A policy is only ever tested once, on the worst day of the year. Everything before that is paperwork. So the questions that matter are the unglamorous ones: what is excluded, what is the waiting period, and who calls whom when something happens.",
      "As a POSP partner with leading life and general insurance companies, our choice is not limited to one insurer's shelf. And because the same practice handles your investments and your tax, cover is sized against what you actually own rather than against a generic multiple of income.",
    ],
    items: [
      { name: "Life Insurance", note: "Term and endowment, sized against real dependants and real liabilities." },
      { name: "Health Insurance", note: "Family floater and individual, read for exclusions before it is signed." },
      { name: "Vehicle Insurance", note: "Private and commercial, from a two-wheeler to a goods fleet." },
      { name: "Property, Fire & Stock", note: "Home, shop and business premises, with stock cover for traders." },
      { name: "Travel Insurance", note: "Single-trip and multi-trip, domestic and overseas." },
      { name: "Cargo, Marine & Transport", note: "Goods in transit, for businesses that move stock." },
    ],
    firstMeeting: [
      "Who depends on your income, and for how many more years",
      "Every policy you already hold, read line by line",
      "The gap between what you are covered for and what you own",
    ],
  },
  {
    key: "tax-and-loans",
    href: "/tax-and-loans/",
    chapter: "III",
    title: "Tax & Loans",
    image: "service-tax",
    hook: "A return is a legal declaration. It is prepared by a lawyer here.",
    emphasis: "prepared by a lawyer",
    standfirst:
      "ITR and GST filing, company returns and loan facilitation, handled by a practice led by a qualified lawyer as well as a tax consultant.",
    body: [
      "Tax is where legal training stops being a line on a profile and starts being useful. A return is a legal declaration, and our founder is a practising lawyer. Knowing how a return reads if it is ever questioned changes how it gets prepared.",
      "For individuals that means an ITR filed correctly and on time, with the deductions you are actually entitled to. For businesses it means GST that stays current instead of becoming a problem in the fourth quarter. And where borrowing is the right answer, it means arranging it without quietly undoing the investment plan.",
    ],
    items: [
      { name: "Individual Tax Filing (ITR)", note: "Salaried, professional and capital-gains returns." },
      { name: "Company Tax Filing", note: "Corporate returns and the compliance calendar around them." },
      { name: "GST Filing & Consultation", note: "Registration, monthly and annual filing, and advisory." },
      { name: "Portfolio Management", note: "Your holdings reviewed as one portfolio, not a pile of statements." },
      { name: "Personal & Consumer Loans", note: "Arranged so repayment does not cannibalise the investment plan." },
    ],
    firstMeeting: [
      "Last year's return, and what it missed",
      "Your filing calendar for the next twelve months",
      "Whether borrowing or liquidating is the cheaper answer",
    ],
  },
];

export function getService(key: ServiceKey): Service {
  const found = services.find((s) => s.key === key);
  if (!found) throw new Error(`Unknown service: ${key}`);
  return found;
}

/** The client's own named framing for the free first consultation. Real terminology. */
export const checkup = {
  title: "The Financial Check-up",
  standfirst:
    "The first conversation costs nothing and commits you to nothing. It exists so that you leave knowing where you actually stand.",
  parts: [
    {
      name: "Financial Thali",
      note: "Everything you hold, laid out on one plate — investments, cover, tax, borrowing — so the gaps and the overlaps are visible at once.",
    },
    {
      name: "Financial Kundli",
      note: "A reading of how those holdings behave over time: what matures when, what compounds, and what quietly expires.",
    },
    {
      name: "Policy Review",
      note: "Every existing policy read for exclusions, waiting periods, and cover that no longer matches your life.",
    },
  ],
} as const;

/** How this works — the four steps from first message to an active plan.
 *  Named `steps`, not `process`: an export called `process` shadows the Node
 *  global inside this module and silently breaks `process.env`. */
export const steps = [
  {
    step: "01",
    title: "You send one message",
    note: "A WhatsApp message or a phone call. No form to fill, no commitment, no fee. Tell us roughly what you are trying to sort out.",
  },
  {
    step: "02",
    title: "The check-up",
    note: "An hour, in person in Bhubaneswar or over a call. Your Financial Thali and Kundli are prepared from what you already hold. You leave with a picture of where you stand whether or not you go further.",
  },
  {
    step: "03",
    title: "A plan you can say no to",
    note: "Written recommendations against your goals and dates, with the reasoning shown. Nothing is placed until you have understood it and agreed to it.",
  },
  {
    step: "04",
    title: "Review, for as long as you like",
    note: "Filing reminders, portfolio reviews when markets move, and claim assistance on the day it matters. This is the part most agents stop doing after the commission clears.",
  },
] as const;

export const communities = [
  {
    name: "Financial Service Solution",
    members: "500+ members",
    note: "Financial health check-ups, Financial Thali and Financial Kundli readings, and policy reviews.",
  },
  {
    name: "Health Plan",
    members: "500+ members",
    note: "Health cover, hospital networks and claim guidance. Proper health for everyone.",
  },
] as const;

export const reasons = [
  {
    title: "Legal training behind the advice",
    body: "Our founder is a practising lawyer, so a policy document, a return or a nomination clause is read the way a contract is read. The fine print is not treated as a formality here.",
  },
  {
    title: "One person, all three",
    body: "Investment, insurance and tax handled under one roof, so no piece of advice quietly contradicts advice you were given somewhere else.",
  },
  {
    title: "2–5% cashback on insurance",
    body: "Returned to you on every insurance product placed through the practice.",
  },
  {
    title: "Support after the signature",
    body: "Claim assistance, portfolio reviews and filing reminders. The relationship is the service, not the transaction.",
  },
];

export const faqs = [
  {
    q: "What does the first meeting cost?",
    a: "Nothing. The Financial Check-up — the Financial Thali and Kundli — is free, and you are under no obligation to place anything afterwards. You keep the picture of where you stand either way.",
  },
  {
    q: "What should I bring?",
    a: "Whatever you already have: policy documents, mutual fund or demat statements, last year's ITR, and any loan papers. If you can't find them, come anyway — half the job is often reconstructing what you actually hold.",
  },
  {
    q: "What is a POSP partner?",
    a: "Point of Sales Person: an IRDAI-recognised route through which an intermediary can place products from multiple insurers rather than being tied to one company. In practice it means the recommendation is not restricted to a single insurer's shelf.",
  },
  {
    q: "How much do I need to start a SIP?",
    a: "Far less than most people assume. The right starting figure is the one you can sustain through a bad year without stopping, which we work out in the check-up rather than guess at now.",
  },
  {
    q: "Do you handle claims, or only sales?",
    a: "Claims too. We treat claim assistance as the main event of an insurance relationship — it is the only moment the policy is actually tested.",
  },
  {
    q: "Can you file my GST as well as my personal return?",
    a: "Yes. Individual ITR, company returns, and GST registration and filing are all handled in-house, which is why your tax position and your investment plan stay consistent with each other.",
  },
  {
    q: "Do you work with people outside Bhubaneswar?",
    a: "Yes. We are based in Bhubaneswar and most of our clients are in Odisha, but calls, WhatsApp and digital filing mean distance is rarely the obstacle.",
  },
  {
    q: "Is my information kept private?",
    a: "Yes. Financial and tax details are handled confidentially and are not shared with anyone outside the engagement.",
  },
];

export const serviceOptions = [
  "Investments & mutual funds",
  "Insurance",
  "Tax & GST filing",
  "Loans",
  "Portfolio management",
  "Something else",
] as const;

export const nav = [
  { href: "/investments/", label: "Investments" },
  { href: "/insurance/", label: "Insurance" },
  { href: "/tax-and-loans/", label: "Tax & Loans" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

/**
 * Next rewrites `next/link` and `next/image` for `basePath`, but NOT the `src`
 * of a plain <img>. Every static file the markup references goes through here
 * so the site works both at a domain root and under a GitHub Pages sub-path.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(path: string): string {
  return `${BASE_PATH}${path}`;
}

/**
 * Internal page links need the same treatment as assets. `next/link` used to
 * prepend basePath on its own; now that navigation is plain anchors, this has
 * to do it, or every link 404s on a sub-path host like GitHub Pages.
 * External, hash, tel: and mailto: targets are passed straight through.
 */
export function href(path: string): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return `${BASE_PATH}${path}`;
}

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.atozfinancialsolutionhub.com";
