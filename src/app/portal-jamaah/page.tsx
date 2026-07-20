"use client";

import { useState } from "react";
import Link from "next/link";
import { waLink } from "@/lib/wa";
import { rupiah } from "@/lib/format";
import SsoRegisterForm from "@/components/SsoRegisterForm";

const tabs = ["Pendaftaran", "Pembayaran", "Manasik", "Dokumen", "Profil"] as const;
type Tab = (typeof tabs)[number];

const pipeline = [
  { label: "Dokumen lengkap", done: true },
  { label: "DP 30% dibayar", done: true },
  { label: "Visa diproses", done: true, active: true },
  { label: "Bimbingan manasik", done: false },
  { label: "Keberangkatan", done: false },
];

const cicilan = [
  { label: "DP 30%", jumlah: 8550000, status: "Lunas" },
  { label: "Cicilan 1 (H-60)", jumlah: 6000000, status: "Lunas" },
  { label: "Cicilan 2 (H-30)", jumlah: 6000000, status: "Jatuh tempo" },
  { label: "Pelunasan (H-14)", jumlah: 7950000, status: "Menunggu" },
];

const dokumen = [
  { label: "KTP", status: "Terverifikasi" },
  { label: "Kartu Keluarga", status: "Terverifikasi" },
  { label: "Paspor (6 bulan+)", status: "Terverifikasi" },
  { label: "Pas foto 5x5", status: "Terverifikasi" },
  { label: "Vaksin meningitis", status: "Terverifikasi" },
  { label: "Visa Umroh", status: "Diproses" },
];

export default function PortalJamaahPage() {
  const [tab, setTab] = useState<Tab>("Pendaftaran");

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Portal Jamaah</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Akun &amp; Pendaftaran</p>
          <h1>Portal Jamaah</h1>
          <p>Kelola pendaftaran, pembayaran, manasik, dan dokumen visa Anda dalam satu tempat.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="tab-bar reveal" role="tablist" aria-label="Tab portal jamaah">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                className={tab === t ? "active" : ""}
                onClick={() => setTab(t)}
                type="button"
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-8 reveal" style={{ marginTop: "1.5rem" }}>
            {tab === "Pendaftaran" && (
              <div>
                <div className="card card-pad" style={{ marginBottom: "1.2rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: ".5rem" }}>
                    <div>
                      <span className="eyebrow on-cream">Kode Registrasi</span>
                      <h2 style={{ fontFamily: "var(--font-head)", fontSize: "1.3rem" }}>MBR-2451</h2>
                      <p style={{ fontSize: ".86rem", color: "var(--ink-soft)" }}>Umroh Ramadhan 10 Hari &middot; 2 jamaah</p>
                    </div>
                    <span className="badge badge-gold">Visa Diproses</span>
                  </div>
                  <h3 style={{ fontSize: "1rem", marginTop: "1.2rem", marginBottom: ".6rem" }}>Status Pendaftaran</h3>
                  <div style={{ display: "grid", gap: ".4rem" }}>
                    {pipeline.map((s) => (
                      <div key={s.label} style={{ display: "flex", alignItems: "center", gap: ".6rem", fontSize: ".9rem" }}>
                        <span style={{ color: s.done ? "var(--cta)" : "var(--line)", fontSize: "1.1rem" }}>{s.done ? "\u2713" : "\u25CB"}</span>
                        <span style={{ color: s.done ? "var(--ink)" : "var(--ink-soft)", fontWeight: s.active ? 700 : 400 }}>{s.label}</span>
                        {s.active && <span className="chip chip-yes" style={{ marginLeft: "auto" }}>Sedang berlangsung</span>}
                      </div>
                    ))}
                  </div>
                </div>
                <p className="hint">Butuh bantuan dengan pendaftaran Anda?</p>
                <a className="btn btn-outline btn-sm mt-2" href={waLink("bantuan pendaftaran MBR-2451")} target="_blank" rel="noopener noreferrer">Hubungi tim Mabrur</a>
              </div>
            )}

            {tab === "Pembayaran" && (
              <div>
                <div className="card card-pad">
                  <h2 style={{ fontSize: "1.2rem", marginBottom: ".4rem" }}>Jadwal Cicilan</h2>
                  <p className="lead" style={{ fontSize: ".88rem", marginBottom: "1rem" }}>Total paket Rp 28.500.000, dibagi 4 termin.</p>
                  <div style={{ display: "grid", gap: ".6rem" }}>
                    {cicilan.map((c) => (
                      <div key={c.label} className="card" style={{ padding: ".9rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".6rem", flexWrap: "wrap" }}>
                        <div>
                          <strong style={{ display: "block", fontSize: ".92rem" }}>{c.label}</strong>
                          <span style={{ fontFamily: "var(--font-head)", color: "var(--brand-deep)" }}>{rupiah(c.jumlah)}</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
                          <span className={`chip ${c.status === "Lunas" ? "chip-yes" : c.status === "Jatuh tempo" ? "chip-no" : ""}`}>{c.status}</span>
                          {c.status !== "Lunas" && (
                            <a className="btn btn-primary btn-sm" href={waLink(`pembayaran ${c.label} MBR-2451`)} target="_blank" rel="noopener noreferrer">Bayar</a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === "Manasik" && (
              <div className="card card-pad">
                <h2 style={{ fontSize: "1.2rem", marginBottom: ".6rem" }}>Jadwal Bimbingan Manasik</h2>
                <p className="lead" style={{ fontSize: ".9rem", marginBottom: "1rem" }}>Wajib hadir sebelum keberangkatan. Lokasi akan dikirim via WhatsApp.</p>
                <div style={{ display: "grid", gap: ".6rem" }}>
                  {[
                    { judul: "Manasik 1, Pengenalan", tgl: "20 Jan 2027, 09:00", tempat: "Kantor Jakarta", done: true },
                    { judul: "Manasik 2, Tawaf & Sai", tgl: "27 Jan 2027, 09:00", tempat: "Kantor Jakarta", done: true },
                    { judul: "Manasik 3, Final & Packing", tgl: "10 Feb 2027, 09:00", tempat: "Kantor Jakarta", done: false },
                  ].map((m) => (
                    <div key={m.judul} className="card" style={{ padding: ".9rem 1rem", display: "flex", gap: ".8rem", alignItems: "center", borderColor: m.done ? "var(--brand)" : "var(--line)" }}>
                      <span style={{ fontSize: "1.4rem", color: "var(--gold)" }}>&#128197;</span>
                      <div style={{ flex: 1 }}>
                        <strong style={{ display: "block", fontSize: ".92rem" }}>{m.judul}</strong>
                        <span style={{ fontSize: ".82rem", color: "var(--ink-soft)" }}>{m.tgl} &middot; {m.tempat}</span>
                      </div>
                      {m.done ? <span className="chip chip-yes">Hadir</span> : <span className="chip">Akan datang</span>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "Dokumen" && (
              <div className="card card-pad">
                <h2 style={{ fontSize: "1.2rem", marginBottom: ".6rem" }}>Dokumen Visa &amp; Persyaratan</h2>
                <p className="lead" style={{ fontSize: ".9rem", marginBottom: "1rem" }}>Status setiap dokumen Anda.</p>
                <div style={{ display: "grid", gap: ".5rem" }}>
                  {dokumen.map((d) => (
                    <div key={d.label} className="card" style={{ padding: ".8rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: ".92rem" }}>{d.label}</span>
                      <span className={`chip ${d.status === "Terverifikasi" ? "chip-yes" : "chip-no"}`}>{d.status}</span>
                    </div>
                  ))}
                </div>
                <p className="hint" style={{ marginTop: "1rem" }}>Demo: upload aktual aktif setelah Anda mendaftar paket sungguhan.</p>
              </div>
            )}

            {tab === "Profil" && (
              <div className="detail-split" style={{ alignItems: "start" }}>
                <div className="card card-pad">
                  <h2 style={{ fontSize: "1.2rem", marginBottom: ".8rem" }}>Profil Jamaah</h2>
                  <div style={{ display: "grid", gap: ".5rem", fontSize: ".92rem" }}>
                    <div><span style={{ color: "var(--ink-soft)" }}>Nama:</span> <strong>Ahmad Fulan</strong></div>
                    <div><span style={{ color: "var(--ink-soft)" }}>WhatsApp:</span> <strong>0812-xxxx-xxx</strong></div>
                    <div><span style={{ color: "var(--ink-soft)" }}>Email:</span> <strong>ahmad@contoh.com</strong></div>
                    <div><span style={{ color: "var(--ink-soft)" }}>Kota:</span> <strong>Jakarta</strong></div>
                  </div>
                </div>
                <div>
                  <SsoRegisterForm compact />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
