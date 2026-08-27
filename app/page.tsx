import Link from "next/link";
import h from "./home.module.css";
import Hero from "@/components/Hero";
import BootScreen from "@/components/BootScreen";
import ChapterRail from "@/components/ChapterRail";
import ServiceBlock from "@/components/ServiceBlock";
import Gallery from "@/components/Gallery";
import galleryContent from "@/content/gallery.json";
import EnquiryForm from "@/components/EnquiryForm";
import { WhatsApp, Phone, ArrowUpRight } from "@/components/Icons";
import {
  brand,
  contact,
  services,
  checkup,
  whatsappLink,
  DEFAULT_WA_MESSAGE,
} from "@/lib/site";

/**
 * Deliberately short. The client's own feedback was that nobody scrolls a long
 * page, so the home page is now hero → the three services → one clear action.
 * The depth that used to live here (FAQ, the four-step process, the SIP curve,
 * the communities, the values) was not deleted — it lives on the service pages,
 * About and Contact, which are all still built and linked.
 */

const chapters = [
  { id: "investments", numeral: "I", name: "Investments" },
  { id: "insurance", numeral: "II", name: "Insurance" },
  { id: "tax-and-loans", numeral: "III", name: "Tax & Loans" },
  { id: "talk", numeral: "IV", name: "Talk" },
];

export default function HomePage() {
  return (
    <>
      <BootScreen />
      <ChapterRail chapters={chapters} />

      <Hero />

      {/* The three services, alternating side and ground. */}
      {services.map((svc, i) => (
        <ServiceBlock
          key={svc.key}
          service={svc}
          index={i}
          flip={i % 2 === 1}
          paper={i % 2 === 1}
        />
      ))}

      {/* Santwana's own photos and clips, edited at /admin. Renders nothing
          at all while the list is empty. */}
      <Gallery content={galleryContent} />

      {/* One action, and the proof that makes it easy to take. */}
      <section id="talk" className={`band ${h.close}`}>
        <div className="shell">
          <div className={h.closeGrid}>
            <div>
              <h2 className="display-xl">
                <span className="linemask">
                  <span>Start with</span>
                </span>
                <span className="linemask">
                  <span style={{ ["--d" as string]: "90ms" }}>
                    one message
                  </span>
                </span>
              </h2>

              <p className={`lead reveal ${h.closeLead}`} style={{ ["--d" as string]: "220ms" }}>
                {checkup.standfirst}
              </p>

              <div className={`action-row reveal ${h.closeActions}`} style={{ ["--d" as string]: "300ms" }}>
                <a
                  className="action action-solid"
                  href={whatsappLink(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsApp size={15} />
                  WhatsApp us
                </a>
                <a className="action" href={contact.mobileHref}>
                  <Phone size={15} />
                  <span className="num">{contact.mobileDisplay}</span>
                </a>
              </div>

              {/* The booking form lives here, not one click away: on a short
                  page the visitor must never have to go looking for it. */}
              <div className={`reveal ${h.closeForm}`} style={{ ["--d" as string]: "360ms" }}>
                <p className="label" style={{ marginBottom: "1.75rem" }}>
                  Or leave your details and we will call you
                </p>
                <EnquiryForm />
              </div>
            </div>

            <div className={`reveal ${h.closeProof}`} style={{ ["--d" as string]: "180ms" }}>
              <p className="label" style={{ marginBottom: "1.5rem" }}>
                {checkup.title} — free, and yours to keep
              </p>
              <div className="register">
                {checkup.parts.map((p) => (
                  <div className="registerRow" key={p.name}>
                    <h3 className="registerName">{p.name}</h3>
                    <p className="registerNote">{p.note}</p>
                  </div>
                ))}
              </div>

              <div className={h.closeLinks}>
                <Link className="tlink" href="/about/">
                  About {brand.lineOne}
                  <ArrowUpRight size={13} />
                </Link>
                <Link className="tlink" href="/contact/">
                  All ways to reach us
                  <ArrowUpRight size={13} />
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  );
}
