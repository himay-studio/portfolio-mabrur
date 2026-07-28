"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import DatePicker from "@/components/DatePicker";
import { keberangkatanList } from "@/data/jadwal";
import { paketList } from "@/data/paket";
import { tanggalLabel, rupiah } from "@/lib/format";
import { Media } from "@/components/Media";

export default function JadwalPage() {
  const [tanggal, setTanggal] = useState("");
  const depDates = keberangkatanList.map((k) => k.iso);

  const filtered = useMemo(() => {
    const all = [...keberangkatanList].sort((a, b) => a.iso.localeCompare(b.iso));
    if (!tanggal) return all;
    return all.filter((k) => k.iso === tanggal);
  }, [tanggal]);

  const grouped = useMemo(() => {
    const groups: { key: string; label: string; items: typeof filtered }[] = [];
    for (const k of filtered) {
      const key = k.iso.slice(0, 7);
      let g = groups.find((x) => x.key === key);
      if (!g) {
        const label = new Date(k.iso + "T00:00:00").toLocaleDateString("id-ID", { month: "long", year: "numeric" });
        g = { key, label, items: [] };
        groups.push(g);
      }
      g.items.push(k);
    }
    return groups;
  }, [filtered]);

  return (
    <div className="wrap" style={{ paddingBottom: "clamp(3.5rem,7vw,6rem)" }}>
      <section className="pagehero" style={{ background: "transparent", color: "var(--ink)", borderBottom: 0 }}>
        <nav className="breadcrumb" style={{ color: "var(--ink-soft)" }} aria-label="Breadcrumb">
          <Link href="/" style={{ color: "var(--brand-deep)" }}>Beranda</Link>
          <span className="sep" style={{ color: "var(--gold)" }}>&#9670;</span>
          <span>Jadwal Keberangkatan</span>
        </nav>
        <p className="eyebrow on-cream mt-4">&#9670; Departure Board</p>
        <h1 style={{ color: "var(--ink)" }}>Jadwal Keberangkatan</h1>
        <p style={{ color: "var(--ink-soft)" }}>Pilih tanggal untuk melihat paket yang berangkat hari itu, atau lihat semua jadwal di bawah.</p>
      </section>

      <div className="card card-pad reveal" style={{ maxWidth: 420, marginBottom: "2rem" }}>
        <label style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", display: "block" }}>Filter berdasarkan tanggal</label>
        <DatePicker value={tanggal} onChange={setTanggal} highlightDates={depDates} placeholder="Pilih tanggal keberangkatan" />
        {tanggal && (
          <button type="button" className="btn btn-outline btn-sm mt-4" onClick={() => setTanggal("")}>
            Tampilkan semua jadwal
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="card card-pad text-center">
          <div style={{ fontSize: "2rem", color: "var(--gold)" }}>&#128197;</div>
          <h3>Tidak ada keberangkatan pada tanggal ini</h3>
          <p className="lead">Pilih tanggal lain atau lihat semua jadwal.</p>
        </div>
      ) : (
        grouped.map((g) => (
          <div key={g.key} style={{ marginBottom: "2.5rem" }}>
            <h2 className="reveal" style={{ fontSize: "1.15rem", marginBottom: "1rem", textTransform: "capitalize" }}>{g.label}</h2>
            <div className="snap-row cols-2 reveal">
              {g.items.map((k, i) => {
                const p = paketList.find((x) => x.slug === k.paketSlug);
                if (!p) return null;
                return (
                  <Link key={i} href={`/paket/${p.slug}`} className="card" style={{ display: "grid", gridTemplateColumns: "120px 1fr", overflow: "hidden" }}>
                    <Media media={`img/paket/${p.slug}-01.jpg`} ratio="1/1" tag={`Foto ${p.nama}.`} alt={p.nama} style={{ height: "100%", objectFit: "cover" }} />
                    <div style={{ padding: "1rem 1.2rem", display: "flex", flexDirection: "column", gap: ".3rem" }}>
                      <span className="eyebrow on-cream" style={{ fontSize: ".68rem" }}>{tanggalLabel(k.iso)}</span>
                      <strong style={{ fontFamily: "var(--font-head)", fontSize: "1.05rem" }}>{p.nama}</strong>
                      <span style={{ fontSize: ".82rem", color: "var(--ink-soft)" }}>{k.hijri} &middot; {k.maskapai} &middot; {k.embarkasi}</span>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: ".3rem" }}>
                        <span style={{ color: "var(--brand-deep)", fontFamily: "var(--font-head)", fontWeight: 600 }}>{rupiah(p.hargaMulai)}</span>
                        <span className={`chip ${k.kuota <= 5 ? "chip-no" : "chip-yes"}`}>Sisa {k.kuota} kursi</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
