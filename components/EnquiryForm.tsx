"use client";

import { useState } from "react";
import s from "./EnquiryForm.module.css";
import { WhatsApp, Mail } from "./Icons";
import { serviceOptions, whatsappLink, contact } from "@/lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "failed"; message: string };

interface Values {
  name: string;
  phone: string;
  email: string;
  interest: string;
  message: string;
}

const EMPTY: Values = {
  name: "",
  phone: "",
  email: "",
  interest: serviceOptions[0],
  message: "",
};

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

export default function EnquiryForm() {
  const [v, setV] = useState<Values>(EMPTY);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [trap, setTrap] = useState("");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setV((prev) => ({ ...prev, [k]: e.target.value }));

  const nameError = touched && !v.name.trim() ? "Please tell us your name." : "";
  const phoneError =
    touched && !/^[0-9+\-\s]{8,}$/.test(v.phone.trim())
      ? "A phone number we can reach you on."
      : "";
  const valid = !!v.name.trim() && /^[0-9+\-\s]{8,}$/.test(v.phone.trim());

  const composed = [
    `Hello, this is ${v.name.trim() || "—"}.`,
    `I'd like help with: ${v.interest}.`,
    v.message.trim() ? `\n${v.message.trim()}` : "",
    `\nYou can reach me on ${v.phone.trim() || "—"}${v.email.trim() ? ` or ${v.email.trim()}` : ""}.`,
  ]
    .filter(Boolean)
    .join(" ");

  const onWhatsApp = (e: React.MouseEvent) => {
    setTouched(true);
    if (!valid) {
      e.preventDefault();
      return;
    }
    // The link's href carries the message; nothing else to do.
  };

  const onEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;

    if (trap) return; // honeypot filled — silently drop

    if (!WEB3FORMS_KEY) {
      setStatus({
        kind: "failed",
        message:
          "Email delivery is not configured yet. Please use the WhatsApp button, or write directly to " +
          contact.email +
          ".",
      });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Website enquiry — ${v.interest}`,
          from_name: "A to Z Financial Solution Hub",
          name: v.name,
          phone: v.phone,
          interest: v.interest,
          message: v.message || "(no message)",
          // Email is optional on this form — phone is what we actually require.
          // The field must be omitted rather than filled with placeholder text,
          // because Web3Forms validates it and would reject the submission.
          ...(looksLikeEmail(v.email)
            ? { email: v.email.trim(), replyto: v.email.trim() }
            : {}),
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ kind: "sent" });
        setV(EMPTY);
        setTouched(false);
      } else {
        setStatus({
          kind: "failed",
          message: `That did not send. Please use WhatsApp, or write to ${contact.email}.`,
        });
      }
    } catch {
      setStatus({
        kind: "failed",
        message: `That did not send — you may be offline. Please use WhatsApp, or write to ${contact.email}.`,
      });
    }
  };

  if (status.kind === "sent") {
    return (
      <div className={s.status} role="status">
        Thank you — your message has reached us. We reply within 24 hours,
        usually sooner. If it is urgent, call{" "}
        <a href={contact.mobileHref} className="ember num">
          {contact.mobileDisplay}
        </a>
        .
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={onEmail} noValidate>
      <div className={s.hp} aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>

      <div className={`${s.field} ${nameError ? s.fieldInvalid : ""}`}>
        <label className={s.label} htmlFor="name">
          Your name
        </label>
        <input
          className={s.input}
          id="name"
          name="name"
          autoComplete="name"
          value={v.name}
          onChange={set("name")}
          placeholder="Full name"
          aria-invalid={!!nameError}
        />
      </div>
      {nameError && <span className={s.error}>{nameError}</span>}

      <div className={`${s.field} ${phoneError ? s.fieldInvalid : ""}`}>
        <label className={s.label} htmlFor="phone">
          Phone
        </label>
        <input
          className={`${s.input} num`}
          id="phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={v.phone}
          onChange={set("phone")}
          placeholder="Mobile number"
          aria-invalid={!!phoneError}
        />
      </div>
      {phoneError && <span className={s.error}>{phoneError}</span>}

      <div className={s.field}>
        <label className={s.label} htmlFor="email">
          Email <span style={{ letterSpacing: "0.1em" }}>(optional)</span>
        </label>
        <input
          className={s.input}
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={v.email}
          onChange={set("email")}
          placeholder="you@example.com"
        />
      </div>

      <div className={s.field}>
        <label className={s.label} htmlFor="interest">
          What is this about
        </label>
        <select
          className={s.select}
          id="interest"
          name="interest"
          value={v.interest}
          onChange={set("interest")}
        >
          {serviceOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div className={s.field}>
        <label className={s.label} htmlFor="message">
          Anything we should know <span style={{ letterSpacing: "0.1em" }}>(optional)</span>
        </label>
        <textarea
          className={s.textarea}
          id="message"
          name="message"
          rows={2}
          value={v.message}
          onChange={set("message")}
          placeholder="A sentence is plenty."
        />
      </div>

      <div className={s.foot}>
        <div className={s.actions}>
          <a
            className="action action-solid"
            href={valid ? whatsappLink(composed) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onWhatsApp}
            role="button"
          >
            <WhatsApp size={15} />
            Send on WhatsApp
          </a>
          <button
            className="action"
            type="submit"
            disabled={status.kind === "sending"}
          >
            <Mail size={15} />
            {status.kind === "sending" ? "Sending…" : "Send by email"}
          </button>
        </div>

        {status.kind === "failed" && (
          <p className={`${s.status} ${s.statusError}`} role="alert">
            {status.message}
          </p>
        )}

        <p className={s.note}>
          WhatsApp opens with your details already written out — we usually
          reply the same day. Your information is never shared.
        </p>
      </div>
    </form>
  );
}
