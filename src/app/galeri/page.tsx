"use client";

import { useState } from "react";
import Link from "next/link";
import { Media } from "@/components/Media";

const kategori = ["Semua", "Makkah", "Madinah", "Manasik", "Hotel", "Jamaah"];

interface Foto { src: string; alt: string; kategori: string; }

const fotos: Foto[] = [
  { src: "img/galeri/galeri-01.jpg", alt: "Masjidil Haram saat fajr", kategori: "Makkah" },
  { src: "img/galeri/galeri-02.jpg", alt: "Kaaba dari atas", kategori: "Makkah" },
  { src: "img/galeri/galeri-03.jpg", alt: "Masjid Nabawi green dome", kategori: "Madinah" },
  { src: "img/galeri/galeri-04.jpg", alt: "Jamaah tawaf", kategori: "Jamaah" },
  { src: "img/galeri/galeri-05.jpg", alt: "Lobi hotel dekat Haram", kategori: "Hotel" },
  { src: "img/galeri/galeri-06.jpg", alt: "Bimbingan manasik", kategori: "Manasik" },
  { src: "img/galeri/galeri-07.jpg", alt: "Pagar Masjid Nabawi malam", kategori: "Madinah" },
  { src: "img/galeri/galeri-08.jpg", alt: "Jamaah ihram berdoa", kategori: "Jamaah" },
  { src: "img/galeri/galeri-09.jpg", alt: "Pillar Zamzam", kategori: "Makkah" },
  { src: "img/galeri/galeri-10.jpg", alt: "Kamar hotel bintang 4", kategori: "Hotel" },
  { src: "img/galeri/galeri-11.jpg", alt: "Pelatihan tawaf", kategori: "Manasik" },
  { src: "img/galeri/galeri-12.jpg", alt: "Jamaah keluarga di Haram", kategori: "Jamaah" },
];

export default function GaleriPage() {
  const [active, setActive] = useState("Semua");
  const shown = active === "Semua" ? fotos : fotos.filter((f) => f.kategori === active);

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Galeri</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Dokumentasi Perjalanan</p>
          <h1>Galeri Foto &amp; Video</h1>
          <p>Momen kebersamaan jamaah Mabrur di Tanah Suci. Setiap foto adalah cerita tamu Allah.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", justifyContent: "center", marginBottom: "2rem" }}>
            {kategori.map((k) => (
              <button
                key={k}
                type="button"
                className={`chip${active === k ? " active" : ""}`}
                onClick={() => setActive(k)}
                aria-pressed={active === k}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="reveal" style={{ columns: "3 280px", columnGap: "1rem" }}>
            {shown.map((f, i) => (
              <div key={i} style={{ breakInside: "avoid", marginBottom: "1rem" }}>
                <Media
                  media={f.src}
                  ratio="4/3"
                  tag={`${f.alt}. Suasana ibadah / perjalanan, golden hour, warm devotional. Rasio 4:3.`}
                  alt={f.alt}
                />
                <p style={{ fontSize: ".78rem", color: "var(--ink-soft)", marginTop: ".35rem" }}>{f.alt} &middot; <span className="chip" style={{ padding: ".15rem .4rem", fontSize: ".68rem" }}>{f.kategori}</span></p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
