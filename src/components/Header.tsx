"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/components/cart/CartContext";
import { waLink } from "@/lib/wa";

const Chevron = () => (
  <svg className="chev" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M9.75 4.5L6 8.25L2.25 4.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** R16 + R16.1 + R32 + R60: dropdown toggles open/closed on click (native Enter/Space too),
 *  additionally opens on desktop hover (R32, pure CSS), closes on Escape + outside-click,
 *  viewport-aware panel positioning (leftmost grows right, rightmost grows left, middle
 *  centres, every panel clamped to viewport). The trigger button does NOT open on focus
 *  (R60): pairing an onFocus opener with an onClick toggler double-fires on every real
 *  click (focus opens, then click immediately toggles it shut), leaving aria-expanded
 *  desynced from what CSS hover/focus-within renders. aria-expanded now tracks the same
 *  "open" state that drives the panel's visibility class. */
export default function Header() {
  const pathname = usePathname();
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openDrawer: openCart, count } = useCart();
  const navRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close dropdowns on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close menus/drawer whenever the route changes
    setOpenDrop(null);
    setDrawer(false);
  }, [pathname]);

  // outside-click + Escape
  useEffect(() => {
    if (!openDrop) return;
    const onDown = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpenDrop(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDrop(null);
        (document.querySelector(`[data-drop="${openDrop}"]`) as HTMLElement)?.focus();
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openDrop]);

  const isActive = (href: string) => {
    const base = href.split("#")[0].replace(/\/$/, "");
    if (base === "" || base === "/") return pathname === "/";
    return pathname === base || pathname.startsWith(base + "/");
  };

  const toggleDrop = (key: string) => setOpenDrop((cur) => (cur === key ? null : key));

  return (
    <div className={`header-shell${scrolled ? " scrolled" : ""}`}>
      <div className="header-bar">
        <Link href="/" className="brand-logo" aria-label="Mabrur Umroh & Haji, beranda">
          {/* Stage 3: real logo mark on disk + CSS wordmark (no AI text rendering risk) */}
          {/* eslint-disable-next-line @next/next/no-img-element -- plain <img> per static-export stack convention */}
          <img className="brand-mark" src="/img/logo-mark.png" alt="" width={44} height={44} />
          <span className="brand-word">
            Mabrur
            <small>Umroh &amp; Haji</small>
          </span>
        </Link>

        <ul className="header-nav" ref={navRef} role="navigation" aria-label="Navigasi utama">
          {/* PAKET, leftmost -> grow-right */}
          <li className={`has-drop${openDrop === "paket" ? " open" : ""}`}>
            <button
              type="button"
              data-drop="paket"
              aria-haspopup="true"
              aria-expanded={openDrop === "paket"}
              onClick={() => toggleDrop("paket")}
            >
              Paket <Chevron />
            </button>
            <div className="mega grow-right" role="menu" aria-label="Paket Umroh dan Haji">
              <div className="mega-inner">
                <div className="mega-grid">
                  <div>
                    <h4><span className="h4-gold">&#9670;</span> Umroh</h4>
                    <ul>
                      <li role="none"><Link role="menuitem" href="/paket/umroh-reguler-9-hari">Umroh Reguler 9 Hari</Link></li>
                      <li role="none"><Link role="menuitem" href="/paket/umroh-eksekutif-vip-9-hari">Umroh Eksekutif VIP</Link></li>
                      <li role="none"><Link role="menuitem" href="/paket/umroh-keluarga-lansia-10-hari">Umroh Keluarga &amp; Lansia</Link></li>
                      <li role="none"><Link role="menuitem" href="/paket/umroh-ramadhan-10-hari">Umroh Ramadhan</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4><span className="h4-gold">&#9670;</span> Plus &amp; Lainnya</h4>
                    <ul>
                      <li role="none"><Link role="menuitem" href="/paket/umroh-plus-turki-12-hari">Umroh Plus Turki</Link></li>
                      <li role="none"><Link role="menuitem" href="/paket/umroh-plus-dubai-12-hari">Umroh Plus Dubai</Link></li>
                      <li role="none"><Link role="menuitem" href="/paket/haji-plus-40-hari">Haji Plus 40 Hari</Link></li>
                      <li role="none"><Link role="menuitem" href="/paket/wisata-religi-wali-songo-3-hari">Wisata Religi Wali Songo</Link></li>
                    </ul>
                  </div>
                </div>
                <div className="mega-foot">
                  <span>Semua paket berizin Kemenag, pembimbing tersertifikasi.</span>
                  <Link href="/paket">Lihat semua &rarr;</Link>
                </div>
              </div>
            </div>
          </li>

          {/* JADWAL, middle -> grow-center */}
          <li className={`has-drop${openDrop === "jadwal" ? " open" : ""}`}>
            <button
              type="button"
              data-drop="jadwal"
              aria-haspopup="true"
              aria-expanded={openDrop === "jadwal"}
              onClick={() => toggleDrop("jadwal")}
            >
              Jadwal <Chevron />
            </button>
            <div className="mega grow-center" role="menu" aria-label="Jadwal keberangkatan dan bimbingan">
              <div className="mega-inner">
                <div className="mega-grid">
                  <div>
                    <h4><span className="h4-gold">&#9670;</span> Jadwal</h4>
                    <ul>
                      <li role="none"><Link role="menuitem" href="/jadwal-keberangkatan">Jadwal Keberangkatan</Link></li>
                      <li role="none"><Link role="menuitem" href="/jadwal-keberangkatan#ramadhan">Keberangkatan Ramadhan</Link></li>
                      <li role="none"><Link role="menuitem" href="/jadwal-keberangkatan#haji">Keberangkatan Haji</Link></li>
                    </ul>
                  </div>
                  <div>
                    <h4><span className="h4-gold">&#9670;</span> Bimbingan</h4>
                    <ul>
                      <li role="none"><Link role="menuitem" href="/pembimbing">Pembimbing &amp; Muthawif</Link></li>
                      <li role="none"><Link role="menuitem" href="/blog/kategori/Manasik">Bimbingan Manasik</Link></li>
                      <li role="none"><Link role="menuitem" href="/portal-jamaah">Portal Jamaah (manasik)</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>

          <li><Link href="/galeri" className={isActive("/galeri") ? "active" : undefined}>Galeri</Link></li>
          <li><Link href="/blog" className={isActive("/blog") ? "active" : undefined}>Blog</Link></li>

          {/* BANTUAN, rightmost -> grow-left */}
          <li className={`has-drop${openDrop === "bantuan" ? " open" : ""}`}>
            <button
              type="button"
              data-drop="bantuan"
              aria-haspopup="true"
              aria-expanded={openDrop === "bantuan"}
              onClick={() => toggleDrop("bantuan")}
            >
              Bantuan <Chevron />
            </button>
            <div className="mega grow-left" role="menu" aria-label="Bantuan dan informasi">
              <div className="mega-inner">
                <div className="mega-grid">
                  <div>
                    <h4><span className="h4-gold">&#9670;</span> Dukungan</h4>
                    <ul>
                      <li role="none"><Link role="menuitem" href="/kontak">Hubungi Kami</Link></li>
                      <li role="none"><Link role="menuitem" href="/faq">FAQ</Link></li>
                      <li role="none"><Link role="menuitem" href="/lacak-pendaftaran">Lacak Pendaftaran</Link></li>
                      <li role="none"><a role="menuitem" href={waLink("bantuan Mabrur")}>Chat WhatsApp</a></li>
                    </ul>
                  </div>
                  <div>
                    <h4><span className="h4-gold">&#9670;</span> Tentang</h4>
                    <ul>
                      <li role="none"><Link role="menuitem" href="/tentang-kami">Tentang Mabrur</Link></li>
                      <li role="none"><Link role="menuitem" href="/testimoni">Testimoni Jamaah</Link></li>
                      <li role="none"><Link role="menuitem" href="/login">Login Jamaah</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>

        <div className="header-right">
          <Link href="/cari" className="header-icon" aria-label="Cari paket atau artikel">
            <svg width="22" height="22" viewBox="0 0 27 27" fill="none" aria-hidden="true"><circle cx="11.4" cy="11.4" r="10.6" stroke="currentColor" strokeWidth={1.6} /><path d="M26.2 26.2 18.9 18.9" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" /></svg>
          </Link>
          <Link href="/dashboard" className="header-icon" aria-label="Dashboard jamaah">
            <svg width="22" height="22" viewBox="0 0 27 27" fill="none" aria-hidden="true"><circle cx="13.5" cy="7" r="6.2" stroke="currentColor" strokeWidth={1.6} /><path d="M2 26c1.7-5.4 6.2-8.8 11.5-8.8S23.3 20.6 25 26" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" /></svg>
          </Link>
          <button type="button" onClick={openCart} className="header-icon" aria-label="Daftar pendaftaran">
            <svg width="22" height="22" viewBox="0 0 27 27" fill="none" aria-hidden="true"><path d="M20.4 7.4H6.6c-.6 0-1.1.3-1.2.8L1.7 23.8c-.2.9.5 1.6 1.4 1.6h21.8c.9 0 1.6-.7 1.4-1.6L21.6 8.2c-.1-.5-.6-.8-1.2-.8z" stroke="currentColor" strokeWidth={1.6} strokeLinejoin="round" /><path d="M10.1 11.1V4.3a3.4 3.4 0 0 1 6.8 0v6.8" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" /></svg>
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
          <button className="header-burger" aria-label="Buka menu" aria-expanded={drawer} aria-controls="headerDrawer" onClick={() => setDrawer((v) => !v)} type="button">
            <svg width="26" height="26" viewBox="0 0 27 27" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" aria-hidden="true"><path d="M1 4h25M1 13h25M1 22h25" /></svg>
          </button>
        </div>
      </div>

      <div className={`header-drawer${drawer ? " open" : ""}`} id="headerDrawer">
        <div className="dr-group"><b>Paket</b></div>
        <Link href="/paket">Semua Paket</Link>
        <Link href="/paket/umroh-reguler-9-hari">Umroh Reguler</Link>
        <Link href="/paket/umroh-plus-turki-12-hari">Umroh Plus Turki</Link>
        <Link href="/paket/umroh-ramadhan-10-hari">Umroh Ramadhan</Link>
        <Link href="/paket/haji-plus-40-hari">Haji Plus</Link>
        <div className="dr-group"><b>Jadwal &amp; Bimbingan</b></div>
        <Link href="/jadwal-keberangkatan">Jadwal Keberangkatan</Link>
        <Link href="/pembimbing">Pembimbing</Link>
        <Link href="/galeri">Galeri</Link>
        <Link href="/blog">Blog</Link>
        <div className="dr-group"><b>Bantuan</b></div>
        <Link href="/tentang-kami">Tentang Kami</Link>
        <Link href="/testimoni">Testimoni</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/lacak-pendaftaran">Lacak Pendaftaran</Link>
        <Link href="/kontak">Kontak</Link>
        <Link href="/login">Login Jamaah</Link>
        <a href={waLink("konsultasi Mabrur")} style={{ color: "var(--brand-deep)" }}>Chat WhatsApp</a>
      </div>
    </div>
  );
}
