"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { waLink } from "@/lib/wa";

/** R24: the result card renders AFTER mount (query param read in useEffect).
 *  The ClientEffects MutationObserver (cloned from portfolio-kilau post-HIM-169)
 *  catches it and adds .in so it never sits at opacity 0. This is the exact
 *  HIM-169 / R24 defect class, handled. */
function LacakInner() {
  const sp = useSearchParams();
  const [kode, setKode] = useState("");
  const [hasil, setHasil] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const runLookup = (k: string) => {
    setLoading(true);
    setHasil(null);
    setTimeout(() => {
      // demo: any MBR-XXXX code shows a pipeline
      setHasil(k.toUpperCase().startsWith("MBR-") ? k.toUpperCase() : `MBR-${k}`);
      setLoading(false);
    }, 600);
  };

  useEffect(() => {
    const id = sp.get("id");
    if (id) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync registration code from URL query param (?id=MBR-2451)
      setKode(id);
      runLookup(id);
    }
  }, [sp]);

  const pipeline = [
    { label: "Dokumen lengkap", done: true },
    { label: "DP 30% dibayar", done: true },
    { label: "Visa diproses", done: true, active: true },
    { label: "Bimbingan manasik", done: false },
    { label: "Keberangkatan", done: false },
  ];

  return (
    <div className="wrap" style={{ paddingBottom: "clamp(3.5rem,7vw,6rem)" }}>
      <section className="pagehero" style={{ background: "transparent", color: "var(--ink)", borderBottom: 0 }}>
        <nav className="breadcrumb" style={{ color: "var(--ink-soft)" }} aria-label="Breadcrumb">
          <Link href="/" style={{ color: "var(--brand-deep)" }}>Beranda</Link>
          <span className="sep" style={{ color: "var(--gold)" }}>&#9670;</span>
          <span>Lacak Pendaftaran</span>
        </nav>
        <p className="eyebrow on-cream mt-4">&#9670; Lacak Status</p>
        <h1 style={{ color: "var(--ink)" }}>Lacak Pendaftaran</h1>
        <p style={{ color: "var(--ink-soft)" }}>Masukkan kode registrasi Anda (format MBR-XXXX) untuk melihat status. Contoh: <Link href="/lacak-pendaftaran/?id=MBR-2451" style={{ color: "var(--brand)", fontWeight: 700 }}>MBR-2451</Link>.</p>
      </section>

      <form
        className="card card-pad reveal"
        style={{ maxWidth: 520, marginBottom: "1.5rem" }}
        onSubmit={(e) => {
          e.preventDefault();
          if (kode.trim()) runLookup(kode.trim());
        }}
      >
        <label htmlFor="kode" style={{ fontWeight: 700, fontSize: ".85rem" }}>Kode Registrasi</label>
        <div style={{ display: "flex", gap: ".5rem", marginTop: ".4rem" }}>
          <input
            id="kode"
            type="text"
            value={kode}
            onChange={(e) => setKode(e.target.value)}
            placeholder="MBR-2451"
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-primary" disabled={loading || !kode.trim()}>
            {loading ? "Mencari..." : "Lacak"}
          </button>
        </div>
      </form>

      {/* This card renders post-mount via setHasil. R24 MutationObserver reveals it. */}
      {hasil && (
        <div className="card card-pad reveal" style={{ borderColor: "var(--gold)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".5rem" }}>
            <div>
              <span className="eyebrow on-cream">Kode Ditemukan</span>
              <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.4rem" }}>{hasil}</h2>
              <p style={{ fontSize: ".86rem", color: "var(--ink-soft)" }}>Umroh Reguler 9 Hari &middot; 2 jamaah &middot; Saudia</p>
            </div>
            <span className="badge badge-gold">Visa Diproses</span>
          </div>
          <h3 style={{ fontSize: "1rem", marginTop: "1.2rem", marginBottom: ".6rem" }}>Status Pendaftaran</h3>
          <div style={{ display: "grid", gap: ".4rem" }}>
            {pipeline.map((s) => (
              <div key={s.label} style={{ display: "flex", alignItems: "center", gap: ".6rem", fontSize: ".9rem" }}>
                <span style={{ color: s.done ? "var(--cta)" : "var(--line)", fontSize: "1.1rem" }}>{s.done ? "\u2713" : "\u25CB"}</span>
                <span style={{ color: s.done ? "var(--ink)" : "var(--ink-soft)", fontWeight: s.active ? 700 : 400 }}>{s.label}</span>
                {s.active && <span className="chip chip-yes" style={{ marginLeft: "auto" }}>Berlangsung</span>}
              </div>
            ))}
          </div>
          <hr className="divider" style={{ margin: "1.2rem 0" }} />
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
            <Link href="/portal-jamaah" className="btn btn-primary btn-sm">Buka Portal</Link>
            <a className="btn btn-outline btn-sm" href={waLink(`lacak pendaftaran ${hasil}`)} target="_blank" rel="noopener noreferrer">Tanya via WhatsApp</a>
          </div>
        </div>
      )}
    </div>
  );
}

export default function LacakPage() {
  return (
    <Suspense fallback={<div className="wrap section"><div className="spinner" /></div>}>
      <LacakInner />
    </Suspense>
  );
}
