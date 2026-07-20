"use client";

import { useState } from "react";
import Link from "next/link";
import type { Paket } from "@/data/paket";
import { rupiah } from "@/lib/format";
import { waLink } from "@/lib/wa";
import { useCart } from "@/components/cart/CartContext";
import { getKeberangkatanByPaket } from "@/data/jadwal";
import { tanggalLabel } from "@/lib/format";
import DatePicker from "@/components/DatePicker";

export default function PaketBookingBox({ paket }: { paket: Paket }) {
  const { add, openCheckout } = useCart();
  const [qty, setQty] = useState(1);
  const [tanggal, setTanggal] = useState("");
  const deps = getKeberangkatanByPaket(paket.slug);

  return (
    <div className="card card-pad sticky-side">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1rem" }}>
        <div>
          <span style={{ fontSize: ".78rem", color: "var(--ink-soft)" }}>mulai</span>
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 600, fontSize: "1.7rem", color: "var(--brand-deep)" }}>{rupiah(paket.hargaMulai)}</div>
          <span style={{ fontSize: ".78rem", color: "var(--ink-soft)" }}>per jamaah</span>
        </div>
        <span className="badge badge-gold">{paket.durasi} Hari</span>
      </div>

      <hr className="divider" style={{ margin: "1rem 0" }} />

      <div style={{ display: "grid", gap: ".7rem", fontSize: ".9rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--ink-soft)" }}>Hotel</span>
          <strong>{paket.hotel.nama}</strong>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--ink-soft)" }}>Bintang</span>
          <span className="stars" aria-label={`${paket.hotel.bintang} bintang`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className={i < paket.hotel.bintang ? "" : "off"}>&#9733;</span>
            ))}
          </span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--ink-soft)" }}>Maskapai</span>
          <strong>{paket.maskapai}</strong>
        </div>
        {deps.length > 0 && (
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "var(--ink-soft)" }}>Keberangkatan terdekat</span>
            <strong>{tanggalLabel(deps[0].iso)}</strong>
          </div>
        )}
      </div>

      <hr className="divider" style={{ margin: "1rem 0" }} />

      <div className="field" style={{ marginBottom: ".8rem" }}>
        <label>Tanggal Keberangkatan</label>
        <DatePicker value={tanggal} onChange={setTanggal} highlightDates={deps.map((d) => d.iso)} placeholder="Pilih tanggal keberangkatan" />
        <span className="hint">Titik emas = tanggal tersedia untuk paket ini.</span>
      </div>

      <div className="field" style={{ marginBottom: "1rem" }}>
        <label>Jumlah Jamaah</label>
        <div className="stepper" style={{ alignSelf: "flex-start" }}>
          <button type="button" aria-label="Kurangi jamaah" onClick={() => setQty((q) => Math.max(1, q - 1))}>&minus;</button>
          <span className="st-val">{qty}</span>
          <button type="button" aria-label="Tambah jamaah" onClick={() => setQty((q) => q + 1)}>+</button>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-block btn-lg"
        onClick={() => {
          add(paket.slug, qty);
          openCheckout();
        }}
      >
        Daftar Sekarang
      </button>
      <a className="btn btn-outline btn-block mt-2" href={waLink(`paket ${paket.nama} Mabrur`)} target="_blank" rel="noopener noreferrer">
        Konsultasi Gratis
      </a>

      <div style={{ marginTop: "1rem", fontSize: ".78rem", color: "var(--ink-soft)", textAlign: "center" }}>
        &#128274; DP 30% aman &middot; &#9989; Bisa cicilan syariah
      </div>
      <div style={{ marginTop: ".5rem", textAlign: "center" }}>
        <Link href="/lacak-pendaftaran" style={{ fontSize: ".8rem", color: "var(--brand)", fontWeight: 700 }}>
          Sudah daftar? Lacak di sini
        </Link>
      </div>
    </div>
  );
}
