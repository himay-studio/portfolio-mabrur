"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/wa";

const messages = [
  (
    <>
      <strong>Izin PPIU U. 556 / 2020</strong> &amp; <strong>PIHK 716 / 2021</strong>
      <span className="ann-dot">|</span>
      Berizin resmi Kemenag, jamaah terlindungi.
    </>
  ),
  (
    <>
      <strong>Keberangkatan berikutnya:</strong> Umroh Ramadhan 1448 H
      <span className="ann-dot">|</span>
      Sisa kuota terbatas.
    </>
  ),
  (
    <>
      <strong>12 tahun</strong>, <strong>9.400+ jamaah</strong> terlayani
      <span className="ann-dot">|</span>
      <a href={waLink("konsultasi umroh Mabrur")} style={{ color: "var(--gold-soft)", fontWeight: 700 }}>
        Konsultasi gratis via WhatsApp
      </a>
    </>
  ),
];

export default function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % messages.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="announce" role="region" aria-label="Pengumuman">
      {messages[i]}
    </div>
  );
}
