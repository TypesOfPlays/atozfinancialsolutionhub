import SiteLink from "@/components/SiteLink";
import s from "./ServicePage.module.css";
import SipCurve from "./SipCurve";
import Marquee from "./Marquee";
import { WhatsApp, ArrowUpRight } from "./Icons";
import {
  services,
  whatsappLink,
  type Service,
  type ServiceKey,
} from "@/lib/site";

export default function ServicePage({ service }: { service: Service }) {
  const others = services.filter((s) => s.key !== service.key);

  const message = `Hello, I'd like to talk about ${service.title.toLowerCase()}.`;

  return (
    <>
      <section className={`shell ${s.head}`}>
        <div className={s.numeral}>
          <span className={s.numeralLine} />
          <p className={s.numeralText}>Chapter {service.chapter} · The practice</p>
        </div>

        <h1
          className={s.title}
          style={{ viewTransitionName: `title-${service.key}` }}
        >
          <span className="linemask">
            <span>{service.title}</span>
          </span>
        </h1>

        <p className={`${s.stand} reveal`} style={{ ["--d" as string]: "120ms" }}>
          {service.standfirst}
        </p>
      </section>

      <div className="shell">
        <hr className="hairline" />
      </div>

      <section className="band">
        <div className="shell">
          <div className={s.body}>
            <div className="prose reveal">
              {service.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className={`${s.meeting} reveal`} style={{ ["--d" as string]: "100ms" }}>
              <h2 className={s.meetingHead}>What the first meeting covers</h2>
              <ul className={s.meetingList}>
                {service.firstMeeting.map((item, i) => (
                  <li className={s.meetingItem} key={item}>
                    <span className={`${s.meetingNum} num`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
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
            <h2 className="display-md reveal">Everything handled here</h2>
          </div>

          <div className="register">
            {service.items.map((item, i) => (
              <div
                className="registerRow reveal"
                key={item.name}
                style={{ ["--d" as string]: `${i * 60}ms` }}
              >
                <h3 className="registerName">{item.name}</h3>
                <p className="registerNote">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The market moment lives on the Investments page, where it is the argument. */}
      {service.key === "investments" && (
        <section className="band">
          <div className="shell">
            <div className="band-head">
              <h2 className="display-md reveal">What a SIP actually does</h2>
              <p className="lead reveal" style={{ ["--d" as string]: "80ms" }}>
                The straight line is what you pay in. The curve is what time does
                to it. The distance between them is the entire argument for
                starting sooner rather than later.
              </p>
            </div>
            <SipCurve />
          </div>
        </section>
      )}

      <Marquee
        words={[
          "Free First Consultation",
          "Reply Within 24 Hours",
          "Bhubaneswar",
        ]}
      />

      <section className="band">
        <div className="shell">
          <div className={s.cta}>
            <h2 className={`${s.ctaTitle} reveal`}>
              Ask one question. It costs nothing.
            </h2>
            <div className="action-row reveal" style={{ ["--d" as string]: "100ms" }}>
              <a
                className="action action-solid"
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsApp size={15} />
                Message us on WhatsApp
              </a>
              <SiteLink className="action" href="/contact/">
                All ways to reach us
                <ArrowUpRight size={14} />
              </SiteLink>
            </div>
          </div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="shell">
          <div className={s.next}>
            {others.map((o) => (
              <SiteLink className={s.nextItem} href={o.href} key={o.key}>
                <span className={s.nextLabel}>Chapter {o.chapter}</span>
                <h2 className={s.nextTitle}>{o.title}</h2>
                <p className={s.nextNote}>{o.standfirst}</p>
              </SiteLink>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function serviceMetadata(key: ServiceKey) {
  const svc = services.find((s) => s.key === key)!;
  return {
    title: svc.title,
    description: svc.standfirst,
  };
}
