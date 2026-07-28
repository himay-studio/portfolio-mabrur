import Link from "next/link";
import { Media } from "@/components/Media";
import PaketCard from "@/components/PaketCard";
import FaqAccordion from "@/components/FaqAccordion";
import { paketList, jenisLabel, jenisUrutan, getPaketByJenis } from "@/data/paket";
import { pembimbingList } from "@/data/pembimbing";
import { testimoniList } from "@/data/testimoni";
import { artikelList } from "@/data/artikel";
import { faqList } from "@/data/faq";
import { waLink } from "@/lib/wa";
import { rupiah } from "@/lib/format";

export default function HomePage() {
  const populer = paketList.filter((p) => p.populer).slice(0, 4);

  return (
    <>
      {/* HERO, R2 split + R15 motion placeholder */}
      <section className="hero">
        <div className="hero-media">
          <div className="hero-ph">
            <Media
              src="/video/hero-mabrur.mp4"
              poster="/img/hero/hero-mabrur-poster.jpg"
              type="video"
              ratio="16/9"
              tag="HERO VIDEO 8s, Veo Lite. Footage Masjidil Haram / Kaaba di fajr, golden hour, jamaah tawaf pelan, hushed devotional. 16:9. (R15, animated-poster fallback on this still bila mp4 belum ada.)"
              alt="Masjidil Haram saat fajr"
              style={{ position: "absolute", inset: 0 }}
            />
          </div>
        </div>
        <div className="hero-scrim" />
        <div className="hero-inner">
          <div className="hero-panel">
            <div className="hero-eyebrow">&#9670; Berizin Kemenag, PPIU U.556/2020</div>
            <h1>
              Menjadi Tamu Allah <span className="accent">dengan Tenang</span>
            </h1>
            <p className="hero-lead">
              Umroh &amp; Haji Plus dengan rombongan kecil, pembimbing berpengalaman, dan hotel dekat
              Haram. Insya Allah, perjalanan yang diberkahi.
            </p>
            <div className="hero-cta">
              <Link href="/paket" className="btn btn-primary btn-lg">
                Lihat Paket Umroh &amp; Haji
              </Link>
              <a className="btn btn-light btn-lg" href={waLink("konsultasi gratis paket Umroh & Haji Mabrur")} target="_blank" rel="noopener noreferrer">
                Konsultasi Gratis
              </a>
            </div>
            <div className="hero-trust">
              <span><span className="ic">&#10003;</span> 12 tahun pengalaman</span>
              <span><span className="ic">&#10003;</span> 9.400+ jamaah</span>
              <span><span className="ic">&#10003;</span> Hotel dekat Haram</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAND */}
      <section className="trust-band">
        <div className="wrap">
          <div className="snap-row cols-4">
            <div className="trust-item">
              <span className="ti-ic" aria-hidden="true">&#9989;</span>
              <div>
                <strong>PPIU U. 556 / 2020</strong>
                <small>Izin Penyelenggara Umroh Kemenag RI</small>
              </div>
            </div>
            <div className="trust-item">
              <span className="ti-ic" aria-hidden="true">&#9989;</span>
              <div>
                <strong>PIHK 716 / 2021</strong>
                <small>Izin Penyelenggara Haji Khusus</small>
              </div>
            </div>
            <div className="trust-item">
              <span className="ti-ic" aria-hidden="true">&#9992;</span>
              <div>
                <strong>Saudia &middot; Garuda</strong>
                <small>Maskapai resmi terdaftar</small>
              </div>
            </div>
            <div className="trust-item">
              <span className="ti-ic" aria-hidden="true">&#9733;</span>
              <div>
                <strong>Hotel bintang 3, 5</strong>
                <small>Dekat Haram &amp; Nabawi</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" id="kategori">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow on-cream">&#9670; Pilih Perjalanan Ibadah</p>
            <h2 style={{ marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Jenis Paket untuk Setiap Niat</h2>
            <p className="lead center-narrow mt-2" style={{ marginInline: "auto" }}>
              Dari umroh reguler untuk pemula hingga haji plus 40 hari, ada paket untuk setiap jamaah
              dan setiap musim.
            </p>
          </div>
          <div className="snap-row cols-3 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {jenisUrutan.map((j) => {
              const ps = getPaketByJenis(j);
              if (ps.length === 0) return null;
              const min = Math.min(...ps.map((p) => p.hargaMulai));
              return (
                <Link key={j} href={`/paket/#${j}`} className="cat-card card" style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <Media
                    media={`img/kategori/${j}.jpg`}
                    ratio="4/3"
                    tag={`Banner kategori ${jenisLabel[j]}. Suasana ibadah, Kaaba / Nabawi / jamaah, golden hour. Rasio 4:3.`}
                    alt={jenisLabel[j]}
                  />
                  <div style={{ padding: "1.2rem" }}>
                    <h3 style={{ fontSize: "1.2rem" }}>{jenisLabel[j]}</h3>
                    <p className="lead" style={{ fontSize: ".9rem", marginTop: ".3rem" }}>{ps.length} paket tersedia</p>
                    <div style={{ marginTop: ".8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: ".82rem", color: "var(--ink-soft)" }}>mulai <strong style={{ color: "var(--brand-deep)", fontFamily: "var(--font-head)" }}>{rupiah(min)}</strong></span>
                      <span style={{ color: "var(--brand)", fontWeight: 700, fontSize: ".85rem" }}>Lihat &rarr;</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED PAKET */}
      <section className="section" style={{ background: "var(--powder-soft)" }} id="paket-unggulan">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow on-cream">&#9670; Paket Unggulan</p>
            <h2 style={{ marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Paling Diminati Jamaah</h2>
          </div>
          <div className="snap-row cols-4 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {populer.map((p) => (
              <PaketCard key={p.slug} paket={p} />
            ))}
          </div>
          <div className="text-center mt-6 reveal">
            <Link href="/paket" className="btn btn-brand">Lihat Semua Paket</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-band">
        <div className="wrap">
          <div className="snap-row cols-4 reveal">
            <div className="stat"><div className="stat-num">12<span className="gold">+</span></div><div className="stat-label">Tahun pengalaman</div></div>
            <div className="stat"><div className="stat-num">9.400<span className="gold">+</span></div><div className="stat-label">Jamaah terlayani</div></div>
            <div className="stat"><div className="stat-num">35</div><div className="stat-label">Max rombongan</div></div>
            <div className="stat"><div className="stat-num">4.9<span className="gold">&#9733;</span></div><div className="stat-label">Rata-rata kepuasan</div></div>
          </div>
        </div>
      </section>

      {/* WHY / PROCESS */}
      <section className="section" id="kenapa-mabrur">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow on-cream">&#9670; Kenapa Mabrur</p>
            <h2 style={{ marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Amanah, Bukan Sekadar Travel</h2>
          </div>
          <div className="snap-row cols-3 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {[
              { ic: "&#9770;", t: "Pembimbing Tersertifikasi", d: "Ustaz lulusan Kemenag mendampingi dari niat hingga tawaf wada. Bukan sekadar pemandu wisata." },
              { ic: "&#127976;", t: "Hotel Dekat Haram", d: "Bintang 3 hingga 5, jarak tempuh kaki kurang dari 500 meter. Ibadah lebih lama, lelah lebih sedikit." },
              { ic: "&#128176;", t: "Harga Transparan", d: "Sudah termasuk visa, asuransi, manasik. Tidak ada biaya tersembunyi yang muncul mendadak." },
              { ic: "&#9855;", t: "Ramah Lansia", d: "Kursi roda di Haram, perawat siaga, tempo pelan. Aman untuk orang tua yang Anda titipkan." },
              { ic: "&#128221;", t: "Bimbingan Manasik", d: "Sesi manasik terstruktur sebelum keberangkatan, agar ibadah sahih dan khusyuk sejak hari pertama." },
              { ic: "&#128241;", t: "Portal Jamaah", d: "Lacak pendaftaran, pembayaran, visa, dan jadwal manasik kapan saja lewat dashboard pribadi." },
            ].map((x) => (
              <div key={x.t} className="card card-pad">
                <div style={{ fontSize: "1.8rem", color: "var(--gold)" }} dangerouslySetInnerHTML={{ __html: x.ic }} />
                <h3 style={{ marginTop: ".6rem", fontSize: "1.15rem" }}>{x.t}</h3>
                <p className="lead" style={{ marginTop: ".4rem", fontSize: ".92rem" }}>{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PEMBIMPING PREVIEW */}
      <section className="section" style={{ background: "var(--dark)", color: "#fff" }} id="pembimbing">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow">&#9670; Pembimbing &amp; Muthawif</p>
            <h2 style={{ color: "#fff", marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Didampingi yang Berpengalaman</h2>
          </div>
          <div className="grid3 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {pembimbingList.map((pb) => (
              <div key={pb.id} className="pb-card">
                <div className="pb-media">
                  <Media media={pb.foto.replace(/^\//, "")} ratio="4/5" tag={`Foto ${pb.nama}, ${pb.gelar}. Potret profesional, warm devotional. Rasio 4:5.`} alt={pb.nama} />
                </div>
                <div className="pb-body">
                  <span className="pb-role">{pb.gelar}</span>
                  <h3 className="pb-name" style={{ color: "var(--ink)" }}>{pb.nama}</h3>
                  <p className="lead" style={{ fontSize: ".85rem" }}>{pb.pengalaman} &middot; {pb.jamaahDibimbing}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6 reveal">
            <Link href="/pembimbing" className="btn btn-gold">Kenali Pembimbing Kami</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="section" id="testimoni">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow on-cream">&#9670; Testimoni Jamaah</p>
            <h2 style={{ marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Kata Mereka yang Pulang</h2>
          </div>
          <div className="snap-row cols-3 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {testimoniList.slice(0, 6).map((t, i) => (
              <article key={i} className="review-card">
                <span className="stars" aria-label={`${t.bintang} bintang`}>
                  {Array.from({ length: 5 }).map((_, s) => <span key={s}>{s < t.bintang ? "\u2605" : "\u2606"}</span>)}
                </span>
                <p className="rc-quote">&ldquo;{t.quote}&rdquo;</p>
                <div className="rc-by">
                  <Media media={t.foto?.replace(/^\//, "")} ratio="1/1" tag={`Foto jamaah ${t.nama}.`} alt={t.nama} className="rc-avatar" style={{ width: 42, height: 42 }} />
                  <div>
                    <strong style={{ fontSize: ".9rem" }}>{t.nama}</strong>
                    <div style={{ fontSize: ".78rem", color: "var(--ink-soft)" }}>{t.paketNama} &middot; {t.kota}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="section" style={{ background: "var(--powder-soft)" }} id="blog">
        <div className="wrap">
          <div className="text-center reveal">
            <p className="eyebrow on-cream">&#9670; Blog &amp; Manasik</p>
            <h2 style={{ marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Persiapan Ibadah Anda</h2>
          </div>
          <div className="grid3 mt-8 reveal" style={{ marginTop: "2rem" }}>
            {artikelList.slice(0, 3).map((a) => (
              <Link key={a.slug} href={`/blog/${a.slug}`} className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <Media media={a.cover.replace(/^\//, "")} ratio="16/9" tag={`Cover artikel ${a.judul}. Suasana ibadah / persiapan umroh. Rasio 16:9.`} alt={a.judul} />
                <div style={{ padding: "1.2rem", display: "flex", flexDirection: "column", gap: ".4rem", flex: 1 }}>
                  <span className="chip" style={{ alignSelf: "flex-start" }}>{a.kategori}</span>
                  <h3 style={{ fontSize: "1.08rem" }}>{a.judul}</h3>
                  <p className="lead" style={{ fontSize: ".88rem" }}>{a.ringkasan}</p>
                  <span style={{ marginTop: "auto", fontSize: ".8rem", color: "var(--ink-soft)" }}>{a.menitBaca} menit baca</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ TEASER */}
      <section className="section" id="faq-teaser">
        <div className="wrap center-narrow">
          <div className="text-center reveal">
            <p className="eyebrow on-cream">&#9670; Pertanyaan Umum</p>
            <h2 style={{ marginTop: ".5rem", fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Yang Sering Ditanyakan</h2>
          </div>
          <div className="mt-8 reveal" style={{ marginTop: "2rem" }}>
            <FaqAccordion items={faqList.slice(0, 5).map((f) => ({ q: f.q, a: f.a }))} />
          </div>
          <div className="text-center mt-6 reveal">
            <Link href="/faq" className="btn btn-outline">Lihat Semua FAQ</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap text-center reveal">
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)" }}>Siap Menjadi Tamu Allah?</h2>
          <p className="center-narrow" style={{ marginInline: "auto", marginTop: ".6rem" }}>
            Konsultasikan rencana umroh atau haji Anda bersama tim Mabrur. Gratis, tanpa komitmen.
          </p>
          <div className="hero-cta" style={{ justifyContent: "center", marginTop: "1.4rem" }}>
            <a className="btn btn-primary btn-lg" href={waLink("konsultasi gratis paket Umroh & Haji Mabrur")} target="_blank" rel="noopener noreferrer">
              Konsultasi Gratis via WhatsApp
            </a>
            <Link href="/paket" className="btn btn-light btn-lg">Lihat Paket</Link>
          </div>
        </div>
      </section>
    </>
  );
}
