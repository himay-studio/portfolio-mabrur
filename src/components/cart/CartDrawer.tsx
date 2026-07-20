"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/CartContext";
import { paketList } from "@/data/paket";
import { rupiah } from "@/lib/format";
import { Media } from "@/components/Media";

export default function CartDrawer() {
  const { lines, open, closeDrawer, remove, setQty, subtotal, count, openCheckout } = useCart();

  return (
    <>
      <div className={`cd-overlay${open ? " open" : ""}`} onClick={closeDrawer} aria-hidden={!open} />
      <aside
        className={`cd-panel${open ? " open" : ""}`}
        role="dialog"
        aria-modal="false"
        aria-label="Daftar pendaftaran paket"
        aria-hidden={!open}
      >
        <div className="cd-head">
          <h3>Pendaftaran ({count})</h3>
          <button type="button" className="cd-close" onClick={closeDrawer} aria-label="Tutup pendaftaran">
            &#10005;
          </button>
        </div>
        <div className="cd-body">
          {lines.length === 0 ? (
            <div className="cd-empty">
              <div style={{ fontSize: "2.4rem", color: "var(--gold)", marginBottom: ".5rem" }}>&#9770;</div>
              <p>Belum ada paket di daftar pendaftaran Anda.</p>
              <Link href="/paket" className="btn btn-outline btn-sm mt-4" onClick={closeDrawer}>
                Lihat Paket
              </Link>
            </div>
          ) : (
            lines.map((l) => {
              const p = paketList.find((x) => x.slug === l.slug);
              if (!p) return null;
              return (
                <div key={l.slug} className="cd-item">
                  <Media
                    media={`img/paket/${p.slug}-01.jpg`}
                    ratio="1/1"
                    tag=""
                    alt={p.nama}
                    className="cdi-img"
                    style={{ width: 64, height: 64 }}
                  />
                  <div>
                    <div className="cdi-name">{p.nama}</div>
                    <div className="cdi-meta">{rupiah(p.hargaMulai)} / jamaah</div>
                    <div className="stepper mt-2" style={{ marginTop: ".35rem" }}>
                      <button type="button" aria-label="Kurangi jamaah" onClick={() => setQty(l.slug, l.qty - 1)}>&minus;</button>
                      <span className="st-val">{l.qty}</span>
                      <button type="button" aria-label="Tambah jamaah" onClick={() => setQty(l.slug, l.qty + 1)}>+</button>
                    </div>
                  </div>
                  <button type="button" className="cdi-rm" onClick={() => remove(l.slug)} aria-label={`Hapus ${p.nama}`}>
                    Hapus
                  </button>
                </div>
              );
            })
          )}
        </div>
        {lines.length > 0 && (
          <div className="cd-foot">
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".9rem" }}>
              <span>Subtotal estimasi</span>
              <strong style={{ color: "var(--brand-deep)" }}>{rupiah(subtotal)}</strong>
            </div>
            <button type="button" className="btn btn-primary btn-block" onClick={openCheckout}>
              Lanjut ke Pendaftaran
            </button>
            <Link href="/cart" className="btn btn-outline btn-block btn-sm" onClick={closeDrawer}>
              Lihat halaman penuh
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
