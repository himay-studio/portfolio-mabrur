"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { paketList } from "@/data/paket";
import { rupiah } from "@/lib/format";
import { waLink } from "@/lib/wa";
import { Media } from "@/components/Media";

export default function CartPage() {
  const { lines, remove, setQty, subtotal, count, openCheckout } = useCart();

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Pendaftaran</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Daftar Pendaftaran</p>
          <h1>Pendaftaran Saya</h1>
          <p>Review paket yang akan Anda daftarkan, lalu lanjut ke formulir pendaftaran.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap detail-split" style={{ alignItems: "start" }}>
          <div className="reveal">
            {lines.length === 0 ? (
              <div className="card card-pad text-center">
                <div style={{ fontSize: "2.4rem", color: "var(--gold)" }}>&#9770;</div>
                <h2 style={{ marginTop: ".5rem" }}>Belum ada paket</h2>
                <p className="lead">Pilih paket umroh atau haji untuk mulai mendaftar.</p>
                <Link href="/paket" className="btn btn-primary mt-4">Lihat Paket</Link>
              </div>
            ) : (
              <div style={{ display: "grid", gap: "1rem" }}>
                {lines.map((l) => {
                  const p = paketList.find((x) => x.slug === l.slug);
                  if (!p) return null;
                  return (
                    <div key={l.slug} className="card" style={{ display: "grid", gridTemplateColumns: "100px 1fr auto", gap: "1rem", alignItems: "center", padding: "1rem" }}>
                      <Media media={`img/paket/${p.slug}-01.jpg`} ratio="1/1" tag={`Foto ${p.nama}.`} alt={p.nama} style={{ width: 100, height: 100, objectFit: "cover" }} />
                      <div>
                        <Link href={`/paket/${p.slug}`} style={{ fontFamily: "var(--font-head)", fontSize: "1.1rem", fontWeight: 600 }}>{p.nama}</Link>
                        <p style={{ fontSize: ".84rem", color: "var(--ink-soft)" }}>{p.durasi} Hari &middot; {p.maskapai} &middot; {rupiah(p.hargaMulai)} / jamaah</p>
                        <div className="stepper mt-2" style={{ marginTop: ".5rem" }}>
                          <button type="button" aria-label="Kurangi jamaah" onClick={() => setQty(l.slug, l.qty - 1)}>&minus;</button>
                          <span className="st-val">{l.qty}</span>
                          <button type="button" aria-label="Tambah jamaah" onClick={() => setQty(l.slug, l.qty + 1)}>+</button>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: "var(--font-head)", fontWeight: 600, color: "var(--brand-deep)" }}>{rupiah(p.hargaMulai * l.qty)}</div>
                        <button type="button" className="cdi-rm" style={{ background: "none", border: 0, color: "#991B1B", cursor: "pointer", fontSize: ".8rem", marginTop: ".4rem" }} onClick={() => remove(l.slug)}>
                          Hapus
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <aside className="reveal">
            <div className="card card-pad sticky-side">
              <h2 style={{ fontSize: "1.2rem" }}>Ringkasan</h2>
              <div style={{ display: "grid", gap: ".5rem", marginTop: ".8rem", fontSize: ".92rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-soft)" }}>Total jamaah</span>
                  <strong>{count}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-soft)" }}>Subtotal</span>
                  <strong>{rupiah(subtotal)}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--ink-soft)" }}>Estimasi DP 30%</span>
                  <strong style={{ color: "var(--brand-deep)" }}>{rupiah(subtotal * 0.3)}</strong>
                </div>
              </div>
              <hr className="divider" style={{ margin: "1rem 0" }} />
              <button type="button" className="btn btn-primary btn-block btn-lg" onClick={openCheckout} disabled={lines.length === 0}>
                Lanjut ke Pendaftaran
              </button>
              <a className="btn btn-outline btn-block btn-sm mt-2" href={waLink("konsultasi pendaftaran Mabrur")} target="_blank" rel="noopener noreferrer">
                Konsultasi Dulu
              </a>
              <p className="hint" style={{ textAlign: "center", marginTop: ".8rem" }}>&#128274; Pembayaran aman via invoice resmi.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
