"use client";

import { useMemo, useState } from "react";
import PaketCard from "@/components/PaketCard";
import Select from "@/components/Select";
import { paketList, jenisLabel, jenisUrutan, type Jenis } from "@/data/paket";

const durasiOpts = [
  { value: "", label: "Semua Durasi" },
  { value: "short", label: "Pendek (1, 12 hari)" },
  { value: "mid", label: "Menengah (9, 10 hari)" },
  { value: "long", label: "Panjang (40 hari)" },
];
const bintangOpts = [
  { value: "", label: "Semua Bintang" },
  { value: "3", label: "Bintang 3" },
  { value: "4", label: "Bintang 4" },
  { value: "5", label: "Bintang 5" },
];
const maskapaiOpts = [
  { value: "", label: "Semua Maskapai" },
  { value: "Saudia", label: "Saudia" },
  { value: "Garuda Indonesia", label: "Garuda Indonesia" },
  { value: "Turkish Airlines", label: "Turkish Airlines" },
  { value: "Etihad", label: "Etihad" },
  { value: "Bus AC", label: "Bus AC (Domestik)" },
];

export default function PaketCatalog() {
  const [jenis, setJenis] = useState<string>("");
  const [durasi, setDurasi] = useState("");
  const [bintang, setBintang] = useState("");
  const [maskapai, setMaskapai] = useState("");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return paketList.filter((p) => {
      if (jenis && p.jenis !== jenis) return false;
      if (maskapai && p.maskapai !== maskapai) return false;
      if (bintang && String(p.hotel.bintang) !== bintang) return false;
      if (durasi === "short" && p.durasi >= 12) return false;
      if (durasi === "mid" && (p.durasi < 9 || p.durasi > 11)) return false;
      if (durasi === "long" && p.durasi < 30) return false;
      if (q && !`${p.nama} ${p.tagline}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [jenis, durasi, bintang, maskapai, q]);

  const grouped = jenisUrutan
    .map((j) => ({ j, items: filtered.filter((p) => p.jenis === j) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="wrap" style={{ paddingBottom: "clamp(3.5rem,7vw,6rem)" }}>
      {/* FILTER RAIL */}
      <div className="card card-pad reveal" style={{ display: "grid", gap: "1rem", marginBottom: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
        <div className="field">
          <label htmlFor="q">Cari Paket</label>
          <input id="q" type="search" placeholder="Nama paket..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <div>
          <label style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", display: "block" }}>Jenis</label>
          <Select
            value={jenis}
            onChange={setJenis}
            placeholder="Semua Jenis"
            options={[{ value: "", label: "Semua Jenis" }, ...jenisUrutan.map((j) => ({ value: j, label: jenisLabel[j] }))]}
          />
        </div>
        <div>
          <label style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", display: "block" }}>Durasi</label>
          <Select value={durasi} onChange={setDurasi} options={durasiOpts} />
        </div>
        <div>
          <label style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", display: "block" }}>Bintang Hotel</label>
          <Select value={bintang} onChange={setBintang} options={bintangOpts} />
        </div>
        <div>
          <label style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", display: "block" }}>Maskapai</label>
          <Select value={maskapai} onChange={setMaskapai} options={maskapaiOpts} />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="card card-pad text-center">
          <div style={{ fontSize: "2.4rem", color: "var(--gold)" }}>&#128269;</div>
          <h3>Tidak ada paket yang cocok</h3>
          <p className="lead">Coba ubah atau hapus filter Anda.</p>
        </div>
      ) : (
        grouped.map((g) => (
          <div key={g.j} id={g.j} style={{ marginBottom: "3rem", scrollMarginTop: "100px" }}>
            <div className="reveal" style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "1rem", marginBottom: "1.2rem", flexWrap: "wrap" }}>
              <div>
                <p className="eyebrow on-cream">&#9670; {g.items.length} paket</p>
                <h2 style={{ fontSize: "clamp(1.5rem,3vw,2rem)" }}>{jenisLabel[g.j as Jenis]}</h2>
              </div>
            </div>
            <div className="snap-row cols-3 reveal">
              {g.items.map((p) => (
                <PaketCard key={p.slug} paket={p} />
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
