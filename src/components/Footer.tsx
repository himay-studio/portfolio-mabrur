import Link from "next/link";
import { waLink } from "@/lib/wa";

const paketLinks = [
  { href: "/paket/#reguler", label: "Umroh Reguler" },
  { href: "/paket/#plus", label: "Umroh Plus Turki & Dubai" },
  { href: "/paket/#ramadhan", label: "Umroh Ramadhan" },
  { href: "/paket/#haji", label: "Haji Plus / Khusus" },
  { href: "/paket/#lansia", label: "Umroh Keluarga & Lansia" },
];

const bantuanLinks = [
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/faq", label: "FAQ" },
  { href: "/lacak-pendaftaran", label: "Lacak Pendaftaran" },
  { href: "/kontak", label: "Kontak & Konsultasi" },
  { href: "/blog", label: "Blog Manasik" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="brand-fallback" style={{ color: "#fff", fontSize: "1.4rem" }}>
              <span className="mihrab" style={{ color: "var(--gold)" }}>&#9770;</span>
              <span className="bf-word">
                Mabrur
                <small style={{ color: "var(--gold-soft)" }}>UMROH &amp; HAJI</small>
              </span>
            </div>
            <p style={{ fontSize: ".9rem", marginTop: ".9rem", color: "rgba(255,255,255,.78)", maxWidth: "38ch" }}>
              PT Mabrur Amanah Wisata. Penyelenggara Perjalanan Ibadah Umroh &amp; Haji Plus berizin
              Kemenag. Menjadi tamu Allah dengan tenang.
            </p>
            <span className="foot-izin">
              <strong>PPIU</strong> U. 556 / 2020 &nbsp;&middot;&nbsp; <strong>PIHK</strong> 716 / 2021
            </span>
            <div className="maskapai-row">
              <span>Saudia</span>
              <span>Garuda Indonesia</span>
              <span>Turkish Airlines</span>
              <span>Oman Air</span>
              <span>Etihad</span>
            </div>
          </div>

          <div>
            <h4>Paket</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".6rem" }}>
              {paketLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Bantuan</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: ".6rem" }}>
              {bantuanLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Kontak &amp; Konsultasi</h4>
            <p style={{ fontSize: ".9rem", color: "rgba(255,255,255,.82)", lineHeight: 1.7 }}>
              Jakarta &middot; Bandung &middot; Surabaya
              <br />
              08:00, 20:00 WIB (Senin, Sabtu)
            </p>
            <a className="btn btn-primary btn-sm mt-4" href={waLink("konsultasi paket Mabrur")} target="_blank" rel="noopener noreferrer">
              Konsultasi WhatsApp
            </a>
          </div>
        </div>
      </div>
      <div className="foot-bar">
        <div className="wrap">
          <span>
            &copy; <span data-year>{new Date().getFullYear()}</span> Mabrur Umroh &amp; Haji.{" "}
            <a href="https://himaystudio.com" target="_blank" rel="noopener">
              Designed &amp; Developed by Himay Studio
            </a>
          </span>
          <span style={{ color: "rgba(255,255,255,.6)" }}>Insya Allah, mabrur untuk setiap jamaah.</span>
        </div>
      </div>
    </footer>
  );
}
