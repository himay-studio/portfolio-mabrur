"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { paketList } from "@/data/paket";
import { rupiah } from "@/lib/format";
import { waLink } from "@/lib/wa";

export default function DashboardPage() {
  const { lines } = useCart();
  const myPaket = lines
    .map((l) => ({ p: paketList.find((x) => x.slug === l.slug)!, qty: l.qty }))
    .filter((x) => x.p);

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Dashboard</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Selamat Datang</p>
          <h1>Dashboard Jamaah</h1>
          <p>Ringkasan pendaftaran, tagihan, dan jadwal manasik Anda.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {/* WELCOME */}
          <div className="card card-pad reveal" style={{ background: "var(--powder-soft)", display: "flex", alignItems: "center", gap: "1.2rem", flexWrap: "wrap" }}>
            <div style={{ fontSize: "2.4rem", color: "var(--gold)" }}>&#9770;</div>
            <div style={{ flex: 1, minWidth: 220 }}>
              <h2 style={{ fontSize: "1.3rem" }}>Assalamualaikum, Jamaah</h2>
              <p className="lead" style={{ fontSize: ".9rem" }}>Ini ringkasan akun Anda. Selesaikan pendaftaran dan persiapan ibadah Anda di sini.</p>
            </div>
            <Link href="/portal-jamaah" className="btn btn-primary btn-sm">Buka Portal Lengkap</Link>
          </div>

          {/* STATS */}
          <div className="grid3 mt-8 reveal" style={{ marginTop: "1.5rem" }}>
            <div className="card card-pad"><span className="eyebrow on-cream">Paket Aktif</span><div style={{ fontFamily: "var(--font-head)", fontSize: "1.8rem", color: "var(--brand-deep)" }}>{myPaket.length}</div></div>
            <div className="card card-pad"><span className="eyebrow on-cream">Total Jamaah</span><div style={{ fontFamily: "var(--font-head)", fontSize: "1.8rem", color: "var(--brand-deep)" }}>{myPaket.reduce((a, b) => a + b.qty, 0)}</div></div>
            <div className="card card-pad"><span className="eyebrow on-cream">Estimasi Tagihan</span><div style={{ fontFamily: "var(--font-head)", fontSize: "1.4rem", color: "var(--brand-deep)" }}>{rupiah(myPaket.reduce((a, b) => a + b.p.hargaMulai * b.qty, 0))}</div></div>
          </div>

          {/* MY REGISTRATIONS */}
          <div className="mt-8 reveal" style={{ marginTop: "2rem" }}>
            <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>Pendaftaran Saya</h2>
            {myPaket.length === 0 ? (
              <div className="card card-pad text-center">
                <div style={{ fontSize: "2rem", color: "var(--gold)" }}>&#128221;</div>
                <h3>Belum ada pendaftaran</h3>
                <p className="lead">Pilih paket dan daftar untuk mulai perjalanan ibadah Anda.</p>
                <Link href="/paket" className="btn btn-primary mt-4">Lihat Paket</Link>
              </div>
            ) : (
              <div className="grid2">
                {myPaket.map(({ p, qty }) => {
                  const kode = `MBR-${1000 + p.slug.length * 137}`;
                  return (
                    <div key={p.slug} className="card card-pad">
                      <div style={{ display: "flex", justifyContent: "space-between", gap: ".6rem", flexWrap: "wrap" }}>
                        <strong style={{ fontFamily: "var(--font-head)" }}>{p.nama}</strong>
                        <span className="badge badge-gold">{kode}</span>
                      </div>
                      <p style={{ fontSize: ".84rem", color: "var(--ink-soft)", marginTop: ".3rem" }}>{qty} jamaah &middot; {rupiah(p.hargaMulai * qty)}</p>
                      <div style={{ marginTop: ".7rem", display: "grid", gap: ".35rem" }}>
                        {[["Dokumen", true], ["DP 30%", qty > 0], ["Visa", false], ["Manasik", false], ["Keberangkatan", false]].map(([label, done]) => (
                          <div key={label as string} style={{ display: "flex", alignItems: "center", gap: ".5rem", fontSize: ".84rem" }}>
                            <span style={{ color: done ? "var(--cta)" : "var(--line)" }}>{done ? "\u2713" : "\u25CB"}</span>
                            <span style={{ color: done ? "var(--ink)" : "var(--ink-soft)" }}>{label}</span>
                          </div>
                        ))}
                      </div>
                      <Link href="/portal-jamaah" className="btn btn-outline btn-sm btn-block mt-4">Lihat Detail</Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* QUICK ACTIONS */}
          <div className="snap-row cols-4 mt-8 reveal" style={{ marginTop: "2rem" }}>
            <Link href="/portal-jamaah" className="card card-pad" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.8rem", color: "var(--gold)" }}>&#128179;</div>
              <strong>Pembayaran</strong>
              <p className="lead" style={{ fontSize: ".82rem" }}>Cicilan &amp; tagihan</p>
            </Link>
            <Link href="/portal-jamaah" className="card card-pad" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.8rem", color: "var(--gold)" }}>&#128197;</div>
              <strong>Jadwal Manasik</strong>
              <p className="lead" style={{ fontSize: ".82rem" }}>Bimbingan pra-berangkat</p>
            </Link>
            <Link href="/portal-jamaah" className="card card-pad" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.8rem", color: "var(--gold)" }}>&#128196;</div>
              <strong>Dokumen Visa</strong>
              <p className="lead" style={{ fontSize: ".82rem" }}>Upload &amp; status</p>
            </Link>
            <a href={waLink("bantuan dashboard Mabrur")} target="_blank" rel="noopener noreferrer" className="card card-pad" style={{ textAlign: "center" }}>
              <div style={{ fontSize: "1.8rem", color: "var(--gold)" }}>&#128172;</div>
              <strong>Bantuan</strong>
              <p className="lead" style={{ fontSize: ".82rem" }}>Chat WhatsApp</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
