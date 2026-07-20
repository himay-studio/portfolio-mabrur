"use client";

import { useState } from "react";
import Link from "next/link";
import { waLink } from "@/lib/wa";
import Select from "@/components/Select";

const offices = [
  { kota: "Jakarta (Kantor Pusat)", alamat: "Jl. KH. Mas Mansyur, Jakarta Pusat", jam: "Senin, Sabtu, 08:00, 20:00 WIB" },
  { kota: "Bandung", alamat: "Jl. Asia Afrika, Bandung", jam: "Senin, Sabtu, 08:00, 17:00 WIB" },
  { kota: "Surabaya", alamat: "Jl. Tunjungan, Surabaya", jam: "Senin, Jumat, 08:00, 17:00 WIB" },
];

export default function KontakPage() {
  const [done, setDone] = useState(false);
  const [topik, setTopik] = useState("umum");

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Kontak</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Konsultasi Gratis</p>
          <h1>Kontak &amp; Konsultasi</h1>
          <p>Punya pertanyaan tentang paket, jadwal, atau pendaftaran? Tim Mabrur siap membantu.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap detail-split" style={{ alignItems: "start" }}>
          <div className="reveal">
            {done ? (
              <div className="card card-pad text-center">
                <div style={{ fontSize: "2.4rem", color: "var(--gold)" }}>&#10003;</div>
                <h2 style={{ marginTop: ".5rem" }}>Pesan Terkirim</h2>
                <p className="lead">Terima kasih sudah menghubungi Mabrur. Tim kami akan membalas via WhatsApp/email Anda segera, Insya Allah.</p>
                <a className="btn btn-primary mt-4" href={waLink("lanjutan konsultasi Mabrur")} target="_blank" rel="noopener noreferrer">
                  Sambil menunggu, chat WhatsApp
                </a>
              </div>
            ) : (
              <form
                className="card card-pad"
                onSubmit={(e) => {
                  e.preventDefault();
                  setDone(true);
                }}
              >
                <h2 style={{ fontSize: "1.4rem", marginBottom: ".5rem" }}>Kirim Pertanyaan</h2>
                <p className="lead" style={{ fontSize: ".9rem", marginBottom: "1.2rem" }}>Isi formulir di bawah, kami balas secepatnya.</p>
                <div style={{ display: "grid", gap: ".9rem" }}>
                  <div className="field">
                    <label htmlFor="k-nama">Nama</label>
                    <input id="k-nama" type="text" required placeholder="Nama Anda" />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: ".9rem" }}>
                    <div className="field">
                      <label htmlFor="k-hp">WhatsApp</label>
                      <input id="k-hp" type="tel" required placeholder="0812xxxxxxx" />
                    </div>
                    <div className="field">
                      <label htmlFor="k-email">Email</label>
                      <input id="k-email" type="email" placeholder="email@contoh.com" />
                    </div>
                  </div>
                  <div>
                    <label style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: ".4rem", display: "block" }}>Topik</label>
                    <Select
                      value={topik}
                      onChange={setTopik}
                      options={[
                        { value: "umum", label: "Pertanyaan umum" },
                        { value: "paket", label: "Pilih paket" },
                        { value: "jadwal", label: "Jadwal keberangkatan" },
                        { value: "lansia", label: "Untuk lansia / keluarga" },
                        { value: "haji", label: "Haji Plus" },
                      ]}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="k-pesan">Pesan</label>
                    <textarea id="k-pesan" rows={4} required placeholder="Tulis pertanyaan Anda..." />
                  </div>
                  <button type="submit" className="btn btn-primary btn-block btn-lg">Kirim Pesan</button>
                  <p className="hint" style={{ textAlign: "center" }}>Atau langsung konsultasi cepat via WhatsApp di bawah.</p>
                </div>
              </form>
            )}
          </div>

          <div className="reveal">
            <a className="card card-pad" href={waLink("konsultasi Mabrur")} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "1rem", background: "var(--brand)", color: "#fff", borderColor: "var(--brand-deep)" }}>
              <span style={{ fontSize: "2rem" }}>&#128172;</span>
              <div>
                <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: "1.15rem", color: "#fff" }}>Konsultasi via WhatsApp</strong>
                <span style={{ fontSize: ".86rem", color: "rgba(255,255,255,.88)" }}>Respon cepat, 08:00, 20:00 WIB</span>
              </div>
              <span style={{ marginLeft: "auto" }}>&rarr;</span>
            </a>

            <div className="card card-pad mt-6" style={{ marginTop: "1.2rem" }}>
              <h3 style={{ fontSize: "1.15rem", marginBottom: ".8rem" }}>Kantor Kami</h3>
              <div style={{ display: "grid", gap: ".9rem" }}>
                {offices.map((o) => (
                  <div key={o.kota} style={{ borderLeft: "3px solid var(--gold)", paddingLeft: ".8rem" }}>
                    <strong style={{ display: "block", fontFamily: "var(--font-head)" }}>{o.kota}</strong>
                    <span style={{ fontSize: ".86rem", color: "var(--ink-soft)" }}>{o.alamat}</span>
                    <div style={{ fontSize: ".78rem", color: "var(--ink-soft)" }}>{o.jam}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card card-pad mt-6" style={{ marginTop: "1.2rem", background: "var(--powder-soft)" }}>
              <h3 style={{ fontSize: "1.05rem" }}>Izin Resmi</h3>
              <p style={{ fontSize: ".86rem", color: "var(--ink-soft)", marginTop: ".3rem" }}>
                PPIU U. 556 / 2020 &middot; PIHK 716 / 2021.<br />
                Terdaftar di Kementerian Agama RI.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
