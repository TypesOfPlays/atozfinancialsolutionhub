import type { Metadata } from "next";
import a from "../about/about.module.css";
import h from "../home.module.css";
import EnquiryForm from "@/components/EnquiryForm";
import Marquee from "@/components/Marquee";
import FaqList from "@/components/FaqList";
import { WhatsApp, Phone } from "@/components/Icons";
import {
  brand,
  person,
  contact,
  communities,
  checkup,
  whatsappLink,
  DEFAULT_WA_MESSAGE,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Talk to A to Z Financial Solution Hub in Bhubaneswar. Call ${contact.mobileDisplay}, message on WhatsApp, or book a free financial check-up.`,
};

export default function ContactPage() {
  return (
    <>
      <section className={`shell ${a.head}`}>
        <h1 className={a.title}>
          <span className="linemask">
            <span>Let&rsquo;s talk</span>
          </span>
        </h1>
        <p className={`${a.subtitle} reveal`} style={{ ["--d" as string]: "140ms" }}>
          The first conversation is free and commits you to nothing. Most people
          start with a WhatsApp message.
        </p>
      </section>

      <div className="shell">
        <hr className="hairline" />
      </div>

      <section className="band">
        <div className="shell">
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
                <a
                  className={h.detail}
                  href={whatsappLink(DEFAULT_WA_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={h.detailLabel}>WhatsApp</span>
                  <span className={`${h.detailValue} num`}>
                    {contact.mobileDisplay}
                  </span>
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

              <div style={{ marginTop: "clamp(2.5rem, 5vw, 4rem)" }}>
                <p className="label" style={{ marginBottom: "1.5rem" }}>
                  What the free check-up includes
                </p>
                <div className="register">
                  {checkup.parts.map((p) => (
                    <div className="registerRow" key={p.name}>
                      <h2 className="registerName">{p.name}</h2>
                      <p className="registerNote">{p.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        words={["Free First Consultation", "Reply Within 24 Hours", brand.city]}
      />

      <section className="band band-rule">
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

      <section className="band">
        <div className="shell">
          <div className="band-head">
            <h2 className="display-md reveal">The WhatsApp communities</h2>
            <p className="lead reveal" style={{ ["--d" as string]: "80ms" }}>
              Where the check-ups, policy reviews and health cover questions
              happen in the open. Ask to be added and we will send the link.
            </p>
          </div>

          <div className={h.communities} style={{ marginTop: 0 }}>
            {communities.map((c, i) => (
              <div
                className={`${h.community} reveal`}
                key={c.name}
                style={{ ["--d" as string]: `${i * 90}ms` }}
              >
                <div>
                  <h3 className={h.communityName}>{c.name}</h3>
                  <p className={h.communityNote}>{c.note}</p>
                </div>
                <span className={h.communityMembers}>{c.members}</span>
              </div>
            ))}
          </div>

          <div className="action-row reveal" style={{ marginTop: "2.5rem" }}>
            <a
              className="action action-solid"
              href={whatsappLink(
                "Hello, please add me to your WhatsApp community."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={15} />
              Ask for the link
            </a>
            <a className="action" href={contact.mobileHref}>
              <Phone size={15} />
              Call instead
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
