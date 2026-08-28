import type { Metadata } from "next";
import SiteLink from "@/components/SiteLink";
import a from "./about.module.css";
import h from "../home.module.css";
import Marquee from "@/components/Marquee";
import { WhatsApp, ArrowUpRight } from "@/components/Icons";
import {
  brand,
  person,
  steps,
  partners,
  reasons,
  whatsappLink,
  DEFAULT_WA_MESSAGE,
  asset,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A to Z Financial Solution Hub is a Bhubaneswar practice covering investments, insurance and tax, founded and led by Santwana Mohapatra, Advocate and Tax & GST Consultant.",
};

const VALUE_NOTES: Record<string, string> = {
  Trust:
    "Earned by being the same practice on the day of the claim as on the day of the sale. Most of our clients arrived by referral from families who tested that.",
  Integrity:
    "Recommending the smaller policy when the smaller policy is right. There is no version of this work where the advice and the commission are allowed to disagree.",
  Commitment:
    "A thousand families is a target, not a boast — and the ones already with us are reviewed every year, not filed away once the paperwork clears.",
};

export default function AboutPage() {
  return (
    <>
      <section className={`shell ${a.head}`}>
        <h1 className={a.title}>
          <span className="linemask">
            <span>The</span>
          </span>
          <span className="linemask">
            <span style={{ ["--d" as string]: "90ms" }}>Practice</span>
          </span>
        </h1>
        <p className={`${a.subtitle} reveal`} style={{ ["--d" as string]: "180ms" }}>
          {brand.name} — {brand.tagline}. {brand.city}, {brand.region}.
        </p>
      </section>

      <div className="shell">
        <hr className="hairline" />
      </div>

      <section className="band">
        <div className="shell">
          <div className={a.feature}>
            <figure className={`${a.figure} reveal`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={a.img}
                src={asset("/img/portrait-full.webp")}
                width={1060}
                height={1484}
                alt={`${person.name}, founder of ${brand.name}`}
                loading="lazy"
                decoding="async"
              />
              <figcaption className={a.caption}>
                {person.name}, Founder
                <br />
                Bhubaneswar Bar Association, est. 1948
              </figcaption>
            </figure>

            <div>
              <div className="prose reveal" style={{ ["--d" as string]: "80ms" }}>
                <p>
                  {brand.name} exists because most families in Odisha are served
                  by three different people who never speak to each other: one
                  who sells the policy, one who files the return, and one who
                  recommends the fund. Each is measured on their own product.
                  Nobody is measured on whether the three fit together.
                </p>
                <p>
                  We handle all three. That is the entire proposition, and it is
                  why the advice on your tax position and the advice on your
                  investments cannot quietly contradict each other here.
                </p>
              </div>

              <blockquote className={`${a.pull} reveal`} style={{ ["--d" as string]: "140ms" }}>
                Helping a thousand families reach financial freedom.
              </blockquote>

              <div className="prose reveal" style={{ ["--d" as string]: "180ms" }}>
                <p>
                  That is our stated mission, and roughly a thousand families
                  have now come through the practice. It continues through two
                  WhatsApp communities where policy reviews, health cover
                  questions and financial check-ups happen in the open, and
                  through the free first consultation we call the Financial
                  Thali and Financial Kundli.
                </p>
                <p>
                  As a POSP-certified partner we place cover across leading
                  insurers — {partners.slice(0, 3).join(", ")} and others —
                  rather than being tied to a single company&rsquo;s shelf.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee words={[...person.values]} />

      {/* The founder sits inside the practice, not above it. */}
      <section className="band">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-md reveal">Who leads it</h2>
          </div>

          <div className={`${a.second} reveal`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={a.secondImg}
              src={asset("/img/portrait-green.webp")}
              width={495}
              height={480}
              alt={person.name}
              loading="lazy"
              decoding="async"
            />
            <div>
              <h3 className="display-md" style={{ marginBottom: "1.5rem" }}>
                {person.name}
              </h3>
              <div className="prose">
                <p>
                  Santwana qualified as a lawyer and then did something most
                  lawyers do not: she went into people&rsquo;s finances. The
                  legal training is not decoration on a profile. A policy
                  document is a contract. A tax return is a legal declaration. A
                  nomination clause decides who actually receives money when it
                  matters most. Reading those properly is a skill, and it is the
                  one this practice is built on.
                </p>
              </div>
              <ul className={h.credentials} style={{ marginTop: "2rem" }}>
                {person.credentials.map((c) => (
                  <li className={h.credential} key={c}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="band band-rule">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-md reveal">Why families stay</h2>
          </div>
          <div className={h.reasons} style={{ marginTop: 0 }}>
            {reasons.map((r, i) => (
              <div
                className={`${h.reasonRow} reveal`}
                key={r.title}
                style={{ ["--d" as string]: `${i * 70}ms` }}
              >
                <h3 className={h.reasonTitle}>{r.title}</h3>
                <p className={h.reasonBody}>{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-md reveal">What we work to</h2>
          </div>
          <div className={a.values}>
            {person.values.map((v, i) => (
              <div
                className={`${a.value} reveal`}
                key={v}
                style={{ ["--d" as string]: `${i * 90}ms` }}
              >
                <h3 className={a.valueName}>{v}</h3>
                <p className={a.valueNote}>{VALUE_NOTES[v]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-md reveal">How working together goes</h2>
            <p className="lead reveal" style={{ ["--d" as string]: "80ms" }}>
              Four steps, none of which cost anything until you have agreed to
              something. You can stop after any of them.
            </p>
          </div>

          <div className={h.process} style={{ marginTop: 0 }}>
            {steps.map((step, i) => (
              <div
                className={`${h.step} reveal`}
                key={step.step}
                style={{ ["--d" as string]: `${i * 80}ms` }}
              >
                <span className={`${h.stepNum} num`}>{step.step}</span>
                <h3 className={h.stepTitle}>{step.title}</h3>
                <p className={h.stepNote}>{step.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="shell">
          <h2 className="display-lg reveal" style={{ maxWidth: "14ch" }}>
            Ask us something
          </h2>
          <div
            className="action-row reveal"
            style={{ ["--d" as string]: "100ms", marginTop: "2.5rem" }}
          >
            <a
              className="action action-solid"
              href={whatsappLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={15} />
              Free check-up
            </a>
            <SiteLink className="action" href="/contact/">
              Contact
              <ArrowUpRight size={14} />
            </SiteLink>
          </div>
        </div>
      </section>
    </>
  );
}
