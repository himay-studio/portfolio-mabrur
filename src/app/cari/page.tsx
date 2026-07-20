"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import PaketCard from "@/components/PaketCard";
import { paketList } from "@/data/paket";
import { artikelList } from "@/data/artikel";

function CariInner() {
  const sp = useSearchParams();
  const initial = sp.get("q") || "";
  const [q, setQ] = useState(initial);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync search term from URL query param (?q=)
    setQ(sp.get("q") || "");
  }, [sp]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return { paket: [], artikel: [] };
    const p = paketList.filter((x) => `${x.nama} ${x.tagline} ${x.deskripsi}`.toLowerCase().includes(term));
    const a = artikelList.filter((x) => `${x.judul} ${x.ringkasan} ${x.isi.join(" ")}`.toLowerCase().includes(term));
    return { paket: p, artikel: a };
  }, [q]);

  const total = results.paket.length + results.artikel.length;

  return (
    <div className="wrap" style={{ paddingBottom: "clamp(3.5rem,7vw,6rem)" }}>
      <section className="pagehero" style={{ background: "transparent", color: "var(--ink)", borderBottom: 0 }}>
        <nav className="breadcrumb" style={{ color: "var(--ink-soft)" }} aria-label="Breadcrumb">
          <Link href="/" style={{ color: "var(--brand-deep)" }}>Beranda</Link>
          <span className="sep" style={{ color: "var(--gold)" }}>&#9670;</span>
          <span>Cari</span>
        </nav>
        <p className="eyebrow on-cream mt-4">&#9670; Pencarian</p>
        <h1 style={{ color: "var(--ink)" }}>Cari Paket &amp; Artikel</h1>
      </section>

      <div className="card card-pad reveal" style={{ marginBottom: "2rem" }}>
        <label htmlFor="q-input" style={{ fontWeight: 700, fontSize: ".85rem" }}>Ketik kata kunci</label>
        <input
          id="q-input"
          type="search"
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Contoh: umroh ramadhan, haji plus, tawaf..."
          style={{ marginTop: ".4rem", fontSize: "1.05rem", padding: "1rem" }}
        />
      </div>

      {q.trim() && (
        <p className="lead reveal" style={{ marginBottom: "1.2rem" }}>
          {total} hasil untuk <strong>&ldquo;{q}&rdquo;</strong>
        </p>
      )}

      {total === 0 && q.trim() && (
        <div className="card card-pad text-center reveal">
          <div style={{ fontSize: "2rem", color: "var(--gold)" }}>&#128269;</div>
          <h3>Tidak ada hasil</h3>
          <p className="lead">Coba kata kunci lain seperti &ldquo;umroh&rdquo;, &ldquo;ramadhan&rdquo;, atau &ldquo;tawaf&rdquo;.</p>
        </div>
      )}

      {results.paket.length > 0 && (
        <div className="reveal" style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Paket ({results.paket.length})</h2>
          <div className="snap-row cols-3">{results.paket.map((p) => <PaketCard key={p.slug} paket={p} />)}</div>
        </div>
      )}

      {results.artikel.length > 0 && (
        <div className="reveal">
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem" }}>Artikel ({results.artikel.length})</h2>
          <div className="grid2">
            {results.artikel.map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="card" style={{ padding: "1.2rem", display: "flex", flexDirection: "column", gap: ".3rem" }}>
                <span className="chip" style={{ alignSelf: "flex-start" }}>{a.kategori}</span>
                <strong style={{ fontFamily: "var(--font-head)", fontSize: "1.05rem" }}>{a.judul}</strong>
                <span style={{ fontSize: ".86rem", color: "var(--ink-soft)" }}>{a.ringkasan}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function CariPage() {
  return (
    <Suspense fallback={<div className="wrap section"><div className="spinner" /></div>}>
      <CariInner />
    </Suspense>
  );
}
