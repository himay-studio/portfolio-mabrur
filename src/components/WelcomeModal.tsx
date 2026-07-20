"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/lib/wa";

/**
 * R13 welcome modal (GENERATED portfolio sites). Opens once per session
 * (sessionStorage flag). Animate in/out, focus-trap while open
 * (role="dialog" aria-modal="true"), close on X / Escape / backdrop, and
 * FULLY UNMOUNT on close so no invisible layer traps clicks (the HIM-93
 * scrim failure in modal form).
 */
const KEY = "mabrur_welcome_seen";

export default function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
    } catch {
      /* ignore */
    }
    const t = setTimeout(() => setOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
    // unmount after the out transition
    setTimeout(() => setMounted(false), 360);
  };

  useEffect(() => {
    if (!open) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- deferred mount so the unmount-on-close transition can run
    setMounted(true);
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),input,textarea,select,[tabindex]:not([tabindex="-1"])'
        );
        if (f.length === 0) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!mounted && !open) return null;

  return (
    <div
      className={`wm-overlay${open ? " in" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="presentation"
    >
      <div
        ref={panelRef}
        className="wm-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="wm-title"
      >
        <div className="wm-stripe" />
        <button
          ref={closeRef}
          className="wm-close"
          onClick={handleClose}
          aria-label="Tutup sambutan"
          type="button"
        >
          &#10005;
        </button>
        <div className="wm-body">
          <div className="wm-eyebrow">Selamat Datang</div>
          <h3 id="wm-title">Assalamualaikum, Jamaah Mabrur</h3>
          <p>
            Selamat datang di himaystudio, kali ini kami sajikan website <strong>Mabrur Umroh &amp;
            Haji</strong>, travel ibadah berizin Kemenag dengan rombongan kecil, pembimbing
            berpengalaman, dan hotel dekat Haram. Jelajahi paketnya, dan Insya Allah sampai jumpa di
            Tanah Suci. Ini demo portfolio dari himaystudio.com.
          </p>
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginTop: "1.2rem" }}>
            <a
              className="btn btn-primary btn-sm"
              href={waLink("konsultasi paket Umroh & Haji Mabrur")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Konsultasi Gratis
            </a>
            <button className="btn btn-outline btn-sm" onClick={handleClose} type="button">
              Lihat Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
