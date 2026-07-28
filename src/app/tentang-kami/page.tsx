import Link from "next/link";
import type { Metadata } from "next";
import { waLink } from "@/lib/wa";
import { Media } from "@/components/Media";

export const metadata: Metadata = { title: "Tentang Kami", description: "PT Mabrur Amanah Wisata, berizin PPIU & PIHK Kemenag. 12 tahun, 9.400+ jamaah terlayani." };

export default function TentangPage() {
  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Tentang Kami</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; 12 Tahun Mengantar Tamu Allah</p>
          <h1>Tentang Mabrur</h1>
          <p>PT Mabrur Amanah Wisata, penyelenggara perjalanan ibadah umroh &amp; haji plus yang berkomitmen pada amanah, transparansi, dan kenyamanan setiap jamaah.</p>
        </div>
      </section>

      {/* LEGALITAS */}
      <section className="section">
        <div className="wrap">
          <div className="detail-split" style={{ alignItems: "center" }}>
            <div className="reveal">
              <p className="eyebrow on-cream">&#9670; Legalitas &amp; Izin Resmi</p>
              <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", marginTop: ".5rem" }}>Berizin Resmi Kemenag RI</h2>
              <p className="lead" style={{ fontSize: "1rem" }}>
                Mabrur terdaftar resmi sebagai Penyelenggara Perjalanan Ibadah Umroh (PPIU) dan
                Penyelenggara Ibadah Haji Khusus (PIHK) di Kementerian Agama Republik Indonesia. Dana
                jamaah terlindungi, ibadah Anda dalam tangan yang tepat.
              </p>
              <div style={{ display: "grid", gap: ".8rem", marginTop: "1.4rem" }}>
                <div className="card card-pad" style={{ display: "flex", alignItems: "center", gap: "1rem", background: "var(--powder-soft)", borderColor: "var(--brand)" }}>
                  <span style={{ fontSize: "2rem", color: "var(--gold)" }}>&#9989;</span>
                  <div>
                    <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: "1.1rem" }}>PPIU No. U. 556 / 2020</strong>
                    <span style={{ fontSize: ".84rem", color: "var(--ink-soft)" }}>Penyelenggara Perjalanan Ibadah Umroh</span>
                  </div>
                </div>
                <div className="card card-pad" style={{ display: "flex", alignItems: "center", gap: "1rem", background: "var(--powder-soft)", borderColor: "var(--brand)" }}>
                  <span style={{ fontSize: "2rem", color: "var(--gold)" }}>&#9989;</span>
                  <div>
                    <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: "1.1rem" }}>PIHK No. 716 / 2021</strong>
                    <span style={{ fontSize: ".84rem", color: "var(--ink-soft)" }}>Penyelenggara Ibadah Haji Khusus</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="reveal">
              <Media media="img/tentang/legalitas.jpg" ratio="4/3" tag="Kantor Mabrur atau plakat izin Kemenag. Warm profesional, premium. Rasio 4:3." alt="Kantor dan legalitas Mabrur" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-band">
        <div className="wrap">
          <div className="snap-row cols-4 reveal">
            <div className="stat"><div className="stat-num">12<span className="gold">+</span></div><div className="stat-label">Tahun beroperasi</div></div>
            <div className="stat"><div className="stat-num">9.400<span className="gold">+</span></div><div className="stat-label">Jamaah terlayani</div></div>
            <div className="stat"><div className="stat-num">3</div><div className="stat-label">Kota: Jakarta, Bandung, Surabaya</div></div>
            <div className="stat"><div className="stat-num">4.9<span className="gold">&#9733;</span></div><div className="stat-label">Rating kepuasan</div></div>
          </div>
        </div>
      </section>

      {/* VISI MISI */}
      <section className="section">
        <div className="wrap">
          <div className="grid2 reveal">
            <div className="card card-pad">
              <span className="eyebrow on-cream">&#9670; Visi</span>
              <h2 style={{ fontSize: "1.4rem", marginTop: ".4rem" }}>Visi Kami</h2>
              <p className="lead" style={{ fontSize: "1rem" }}>
                Menjadi penyelenggara perjalanan ibadah umroh &amp; haji paling terpercaya di Indonesia,
                yang menghadirkan pengalaman tenang, sahih, dan mabrur bagi setiap tamu Allah.
              </p>
            </div>
            <div className="card card-pad">
              <span className="eyebrow on-cream">&#9670; Misi</span>
              <h2 style={{ fontSize: "1.4rem", marginTop: ".4rem" }}>Misi Kami</h2>
              <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: ".5rem", marginTop: ".6rem" }}>
                {[
                  "Mendampingi setiap jamaah dengan pembimbing bersertifikat Kemenag.",
                  "Menjaga transparansi harga, hotel, dan jadwal tanpa biaya tersembunyi.",
                  "Memberi kenyamanan khusus untuk lansia dan keluarga.",
                  "Menumbuhkan kekhusyukan melalui bimbingan manasik terstruktur.",
                ].map((m) => (
                  <li key={m} style={{ display: "flex", gap: ".5rem", fontSize: ".92rem" }}>
                    <span style={{ color: "var(--gold)" }}>&#9670;</span> {m}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* MITRA */}
      <section className="section" style={{ background: "var(--powder-soft)" }}>
        <div className="wrap text-center">
          <p className="eyebrow on-cream">&#9670; Mitra Resmi</p>
          <h2 style={{ fontSize: "clamp(1.6rem,3vw,2.2rem)", marginTop: ".5rem" }}>Maskapai &amp; Hotel Partner</h2>
          <p className="lead center-narrow" style={{ marginInline: "auto" }}>Kami bekerja sama dengan maskapai dan hotel terverifikasi untuk kelancaran ibadah Anda.</p>
          <div className="snap-row cols-4 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {["Saudia", "Garuda Indonesia", "Turkish Airlines", "Etihad", "Oman Air", "Maysan Al Mashaer 5\u2605", "Zowar Al Bait 4\u2605", "Swissotel Makkah 5\u2605"].map((m) => (
              <div key={m} className="card card-pad" style={{ fontFamily: "var(--font-head)", fontWeight: 600, textAlign: "center" }}>{m}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap text-center reveal">
          <h2>Percayakan Ibadah Anda pada yang Berizin</h2>
          <p className="center-narrow" style={{ marginInline: "auto" }}>Tim Mabrur siap menjawab setiap pertanyaan Anda.</p>
          <a className="btn btn-primary btn-lg mt-4" href={waLink("tentang Mabrur, konsultasi")} target="_blank" rel="noopener noreferrer">
            Hubungi Kami
          </a>
        </div>
      </section>
    </>
  );
}
