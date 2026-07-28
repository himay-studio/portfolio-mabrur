"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/wa";

/**
 * R37: dismissable floating CTA banner converting a portfolio visitor into a
 * Himay Studio lead. Opens once per session (sessionStorage flag), fully
 * UNMOUNTS on close (no invisible click-trapping layer, the R13/HIM-93 rule
 * in banner form), and sits bottom-LEFT so it never overlaps the bottom-right
 * WhatsApp float (R10/R17).
 */
const KEY = "mabrur_floating_cta_seen";

export default function FloatingCta() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setOpen(true), 2600);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    setTimeout(() => setMounted(false), 360);
  };

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deferred mount so the unmount-on-close transition can run
    setMounted(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!mounted && !open) return null;

  return (
    <div className={`fcta${open ? " in" : ""}`} role="region" aria-label="Ajakan membuat website">
      <button ref={closeRef} className="fcta-close" onClick={handleClose} aria-label="Tutup" type="button">
        &#10005;
      </button>
      <p className="fcta-text">Looking for a website like this?</p>
      <a
        className="btn btn-primary btn-sm fcta-btn"
        href={waLink("konsultasi pembuatan website portfolio Mabrur")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClose}
      >
        Build Yours with Himay Studio
      </a>
    </div>
  );
}
