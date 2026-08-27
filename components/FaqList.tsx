"use client";

import { useId, useState } from "react";
import s from "./FaqList.module.css";
import { faqs } from "@/lib/site";

export default function FaqList() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className={s.list}>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const panelId = `${base}-panel-${i}`;
        const btnId = `${base}-btn-${i}`;

        return (
          <div key={f.q} className={`${s.row} ${isOpen ? s.open : ""}`}>
            <h3 style={{ margin: 0 }}>
              <button
                id={btnId}
                type="button"
                className={s.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className={s.q}>{f.q}</span>
                <span className={s.sign} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={s.panel}
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
            >
              <div className={s.panelInner}>
                <p className={s.a}>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
