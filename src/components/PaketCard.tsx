"use client";

import Link from "next/link";
import type { Paket } from "@/data/paket";
import { useCart } from "@/components/cart/CartContext";
import { rupiah } from "@/lib/format";
import { Media } from "@/components/Media";

function Stars({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={`${n} bintang`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < n ? "" : "off"}>&#9733;</span>
      ))}
    </span>
  );
}

export default function PaketCard({ paket }: { paket: Paket }) {
  const { add } = useCart();
  return (
    <article className="paket-card">
      <div className="pc-media">
        <span className="pc-badges">
          {paket.badges.map((b) => (
            <span key={b} className={`badge ${b === "VIP" ? "badge-vip" : b === "Ramadhan" ? "badge-ramadhan" : "badge-gold"}`}>
              {b}
            </span>
          ))}
        </span>
        <Media
          media={`img/paket/${paket.slug}-01.jpg`}
          ratio="1:1"
          tag={`${paket.nama}. Foto hero paket: suasana ibadah, Kaaba / Nabawi / hotel, golden hour. Rasio 1:1.`}
          alt={`Foto ${paket.nama}`}
          className="pc-img"
        />
      </div>
      <div className="pc-body">
        <h3 className="pc-name">{paket.nama}</h3>
        <p className="pc-tag">{paket.tagline}</p>
        <div className="pc-meta">
          <span>&#128197; {paket.durasi} Hari</span>
          <span>&#9992; {paket.maskapai}</span>
        </div>
        <div className="pc-meta">
          <span>&#9733; {paket.hotel.nama}</span>
        </div>
        <Stars n={paket.hotel.bintang} />
        <div className="pc-price">
          {rupiah(paket.hargaMulai)}
          <small>mulai per jamaah</small>
        </div>
        <div className="pc-actions">
          <Link href={`/paket/${paket.slug}`} className="btn btn-outline btn-sm">
            Lihat Paket
          </Link>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => add(paket.slug)}>
            Daftar
          </button>
        </div>
      </div>
    </article>
  );
}
