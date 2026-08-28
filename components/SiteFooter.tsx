import SiteLink from "@/components/SiteLink";
import s from "./SiteFooter.module.css";
import { Phone, Mail, Pin, WhatsApp } from "./Icons";
import Turn from "./Turn";
import {
  brand,
  person,
  contact,
  nav,
  partners,
  whatsappLink,
  DEFAULT_WA_MESSAGE,
  asset,
} from "@/lib/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={s.footer}>
      <div className="shell">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={s.footerLogo}
          src={asset("/img/logo-mark.webp")}
          width={550}
          height={405}
          alt={brand.name}
        />
        <SiteLink href="/contact/" className={s.signoff}>
          Let&rsquo;s talk
        </SiteLink>

        <div className={s.grid}>
          <div className={s.col}>
            <p className={s.colHead}>Reach us</p>
            <a className={s.link} href={contact.mobileHref}>
              <span className="num">{contact.mobileDisplay}</span>
            </a>
            <a className={s.link} href={contact.officeHref}>
              <span className="num">{contact.office}</span> · Office
            </a>
            <a
              className={s.link}
              href={whatsappLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>

          <div className={s.col}>
            <p className={s.colHead}>Write</p>
            <a className={s.link} href={contact.emailHref}>
              {contact.email}
            </a>
            <p className={s.link} style={{ margin: 0 }}>
              {contact.location}
            </p>
          </div>

          <div className={s.col}>
            <p className={s.colHead}>Practice</p>
            {nav.map((item) => (
              <SiteLink key={item.href} href={item.href} className={s.link}>
                {item.label}
              </SiteLink>
            ))}
          </div>

          <div className={s.col}>
            <p className={s.colHead}>Insurance placed across</p>
            <ul className={s.partnerList}>
              {partners.map((p) => (
                <li key={p} className={s.partner}>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={s.base}>
          <p className={s.fine}>
            © {year} {brand.name}. Founded and led by {person.name},
            {" "}Advocate, Tax &amp; GST Consultant.
          </p>
          <p className={s.fine}>
            Mutual fund investments are subject to market risk. Read all scheme
            related documents carefully. Insurance is the subject matter of
            solicitation.
          </p>
        </div>
      </div>
    </footer>
  );
}
