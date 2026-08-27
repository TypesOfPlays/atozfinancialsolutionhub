import Link from "next/link";
import h from "./home.module.css";
import Hero from "@/components/Hero";
import BootScreen from "@/components/BootScreen";
import ChapterRail from "@/components/ChapterRail";
import Marquee from "@/components/Marquee";
import Parallax from "@/components/Parallax";
import SipCurve from "@/components/SipCurve";
import FaqList from "@/components/FaqList";
import EnquiryForm from "@/components/EnquiryForm";
import { ArrowRight, Phone, Mail, Pin, WhatsApp } from "@/components/Icons";
import {
  brand,
  person,
  contact,
  services,
  reasons,
  checkup,
  steps,
  communities,
  partners,
  whatsappLink,
  DEFAULT_WA_MESSAGE,
  asset,
} from "@/lib/site";

const chapters = [
  { id: "firm", numeral: "I", name: "The firm" },
  { id: "practice", numeral: "II", name: "What we do" },
  { id: "compounding", numeral: "III", name: "Compounding" },
  { id: "checkup", numeral: "IV", name: "The check-up" },
  { id: "questions", numeral: "V", name: "Questions" },
  { id: "talk", numeral: "VI", name: "Talk" },
];

export default function HomePage() {
  return (
    <>
      <BootScreen />
      <ChapterRail chapters={chapters} />

      <Hero />

      {/* ------------------------------------------------------ CHAPTER I */}
      <section id="firm" className="band band-rule">
        <div className="shell">
          <div className={h.her}>
            <div>
              <h2 className={h.herStatement}>
                <span className="linemask">
                  <span>Most people are sold a product.</span>
                </span>
                <span className="linemask">
                  <span style={{ ["--d" as string]: "100ms" }}>
                    <em>Very few are asked what the money is for.</em>
                  </span>
                </span>
              </h2>

              <div className="prose reveal" style={{ ["--d" as string]: "80ms" }}>
                <p>
                  {brand.name} has spent more than fifteen years in{" "}
                  {brand.city} doing the unglamorous half of financial advice:
                  reading the policy before it is signed, checking what a return
                  actually declares, and asking what a family is saving towards
                  before recommending anything at all.
                </p>
                <p>
                  The practice is led by {person.name}, a practising lawyer as
                  well as a Tax &amp; GST consultant and a POSP-certified
                  insurance partner. That combination is unusual, and it is the
                  whole point — the fine print is not sent to someone else to
                  read.
                </p>
                <p>
                  Our mission is to help a thousand families reach financial
                  freedom. Around a thousand have come through the practice so
                  far.
                </p>
              </div>

              <ul className={`${h.credentials} reveal`} style={{ ["--d" as string]: "160ms" }}>
                {person.credentials.map((c) => (
                  <li className={h.credential} key={c}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <Parallax speed={-0.07} className={h.herParallax}>
            <figure className={`${h.herFigure} reveal`} style={{ ["--d" as string]: "120ms" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className={h.herImg}
                src={asset("/img/portrait-full.webp")}
                width={1060}
                height={1484}
                alt={`${person.name} outside the Bhubaneswar Bar Association`}
                loading="lazy"
                decoding="async"
              />
              <figcaption className={h.herCaption}>
                {person.name}, Founder
                <br />
                Bhubaneswar Bar Association, est. 1948
              </figcaption>
            </figure>
            </Parallax>
          </div>

          <div className={h.reasons}>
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

      <Marquee words={[...person.values, "Fifteen Years", "One Thousand Families"]} />

      {/* ----------------------------------------------------- CHAPTER II */}
      <section id="practice" className="band">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-lg">
              <span className="linemask">
                <span>Three things,</span>
              </span>
              <span className="linemask">
                <span style={{ ["--d" as string]: "90ms" }}>one hand</span>
              </span>
            </h2>
            <p className="lead reveal" style={{ ["--d" as string]: "80ms" }}>
              Investment, insurance and tax are usually three different agents
              giving three answers that quietly contradict each other. Here they
              are one conversation.
            </p>
          </div>

          <div className={h.practice}>
            {services.map((svc, i) => (
              <Link
                href={svc.href}
                key={svc.key}
                className={`${h.service} reveal`}
                style={{ ["--d" as string]: `${i * 90}ms` }}
              >
                <div className={h.serviceTop}>
                  <span className={h.serviceNum}>{svc.chapter}</span>
                  <div className={h.serviceMain}>
                    <h3 className={h.serviceTitle}>{svc.title}</h3>
                    <p className={h.serviceStand}>{svc.standfirst}</p>
                    <ul className={h.serviceItems}>
                      {svc.items.slice(0, 4).map((it) => (
                        <li className={h.serviceItem} key={it.name}>
                          {it.name}
                        </li>
                      ))}
                    </ul>
                    <span className={h.serviceGo}>
                      Read the detail
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className={`${h.partners} reveal`}>
            <p className={h.partnersLabel}>Insurance placed across</p>
            {partners.map((p) => (
              <span className={h.partnerName} key={p}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- CHAPTER III */}
      <section id="compounding" className="band band-rule">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-lg">
              <span className="linemask">
                <span>Time does</span>
              </span>
              <span className="linemask">
                <span style={{ ["--d" as string]: "90ms" }}>most of the work</span>
              </span>
            </h2>
            <p className="lead reveal" style={{ ["--d" as string]: "80ms" }}>
              This is the argument for starting a SIP early, drawn rather than
              claimed. The straight line is what you pay in. The curve is what
              patience does to it.
            </p>
          </div>

          <SipCurve />
        </div>
      </section>

      {/* ----------------------------------------------------- CHAPTER IV */}
      <section id="checkup" className="band">
        <div className="shell">
          <div className={h.checkup}>
            <div>
              <h2 className="display-lg">
                <span className="linemask">
                  <span>{checkup.title}</span>
                </span>
              </h2>
              <p className="lead reveal" style={{ ["--d" as string]: "80ms", marginTop: "1.75rem" }}>
                {checkup.standfirst}
              </p>
              <div className="action-row reveal" style={{ ["--d" as string]: "160ms", marginTop: "2.25rem" }}>
                <a
                  className="action action-solid"
                  href={whatsappLink(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp size={15} />
                  Book yours
                </a>
              </div>
            </div>

            <div className="register reveal" style={{ ["--d" as string]: "120ms" }}>
              {checkup.parts.map((p) => (
                <div className="registerRow" key={p.name}>
                  <h3 className="registerName">{p.name}</h3>
                  <p className="registerNote">{p.note}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={h.process}>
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

      {/* ------------------------------------------------------ CHAPTER V */}
      <section id="questions" className="band band-rule">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-lg">
              <span className="linemask">
                <span>Questions</span>
              </span>
              <span className="linemask">
                <span style={{ ["--d" as string]: "90ms" }}>people ask</span>
              </span>
            </h2>
          </div>
          <FaqList />
        </div>
      </section>

      {/* ----------------------------------------------------- CHAPTER VI */}
      <section id="talk" className="band">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-lg">
              <span className="linemask">
                <span>Start with</span>
              </span>
              <span className="linemask">
                <span style={{ ["--d" as string]: "90ms" }}>one message</span>
              </span>
            </h2>
            <p className="lead reveal" style={{ ["--d" as string]: "80ms" }}>
              Tell us roughly what you are trying to sort out. The first
              conversation is free and you are not committing to anything.
            </p>
          </div>

          <div className={h.talk}>
            <div className="reveal">
              <EnquiryForm />
            </div>

            <div className="reveal" style={{ ["--d" as string]: "120ms" }}>
              <div className={h.details}>
                <a className={h.detail} href={contact.mobileHref}>
                  <span className={h.detailLabel}>Mobile</span>
                  <span className={`${h.detailValue} num`}>
                    {contact.mobileDisplay}
                  </span>
                </a>
                <a className={h.detail} href={contact.officeHref}>
                  <span className={h.detailLabel}>Office</span>
                  <span className={`${h.detailValue} num`}>{contact.office}</span>
                </a>
                <a className={h.detail} href={contact.emailHref}>
                  <span className={h.detailLabel}>Email</span>
                  <span className={h.detailValue}>{contact.email}</span>
                </a>
                <div className={h.detail}>
                  <span className={h.detailLabel}>Where</span>
                  <span className={h.detailValue}>{contact.location}</span>
                </div>
              </div>

              <div className={h.communities}>
                <p className="label" style={{ marginBottom: "1.5rem" }}>
                  Or join the WhatsApp communities
                </p>
                {communities.map((c) => (
                  <div className={h.community} key={c.name}>
                    <div>
                      <h3 className={h.communityName}>{c.name}</h3>
                      <p className={h.communityNote}>{c.note}</p>
                    </div>
                    <span className={h.communityMembers}>{c.members}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
