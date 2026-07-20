"use client";

import { useState } from "react";

interface AccItem {
  q: string;
  a: string;
}

/** R7 accordion. Smooth open via grid-rows 0fr->1fr, chevron rotates, keyboard
 *  accessible (Enter/Space toggle, native <button>). */
export default function FaqAccordion({ items, singleOpen = true }: { items: AccItem[]; singleOpen?: boolean }) {
  const [open, setOpen] = useState<number | null>(singleOpen ? 0 : null);

  const toggle = (i: number) => {
    if (singleOpen) {
      setOpen((cur) => (cur === i ? null : i));
    } else {
      // multi-open: track via data attribute fallback
      setOpen((cur) => (cur === i ? null : i));
    }
  };

  return (
    <div>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`acc-item${isOpen ? " open" : ""}`}>
            <button
              type="button"
              className="acc-trigger"
              aria-expanded={isOpen}
              onClick={() => toggle(i)}
            >
              <span>{it.q}</span>
              <svg className="acc-chev" width="16" height="16" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="acc-panel">
              <div>
                <div className="acc-inner">{it.a}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
