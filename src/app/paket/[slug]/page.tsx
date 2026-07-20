import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { paketList, getPaketBySlug, getRelatedPaket, jenisLabel } from "@/data/paket";
import { getPembimbing } from "@/data/pembimbing";
import { getTestimoniByPaket } from "@/data/testimoni";
import PaketGallery from "@/components/PaketGallery";
import PaketBookingBox from "@/components/PaketBookingBox";
import PaketCard from "@/components/PaketCard";
import { Media } from "@/components/Media";

export function generateStaticParams() {
  return paketList.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const p = getPaketBySlug(slug);
    if (!p) return { title: "Paket tidak ditemukan" };
    return {
      title: p.nama,
      description: p.tagline,
    };
  });
}

export default async function PaketDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const paket = getPaketBySlug(slug);
  if (!paket) notFound();

  const pembimbing = getPembimbing(paket.pembimbingId);
  const testimoni = getTestimoniByPaket(paket.slug);
  const related = getRelatedPaket(paket, 3);

  const galleryLabels = ["Hotel & eksterior", "Kamar hotel", "Masjidil Haram / Kaaba", "Masjid Nabawi", "Jamaah tawaf"];

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <Link href="/paket">Paket</Link>
            <span className="sep">&#9670;</span>
            <span>{paket.nama}</span>
          </nav>
          <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem", marginTop: ".8rem" }}>
            {paket.badges.map((b) => (
              <span key={b} className={`badge ${b === "VIP" ? "badge-vip" : b === "Ramadhan" ? "badge-ramadhan" : "badge-gold"}`}>{b}</span>
            ))}
            <span className="badge badge-powder">{jenisLabel[paket.jenis]}</span>
          </div>
          <h1 style={{ marginTop: ".6rem" }}>{paket.nama}</h1>
          <p>{paket.tagline}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "2.5rem" }}>
        <div className="wrap">
          <div className="detail-split">
            {/* LEFT: R18 gallery + narrative */}
            <div>
              <PaketGallery
                images={paket.gallery}
                alts={paket.gallery.map((_, i) => `${paket.nama} foto ${i + 1}`)}
                labels={galleryLabels}
                ratio="4/3"
              />

              <div className="card card-pad mt-6 reveal" style={{ marginTop: "1.5rem" }}>
                <h2 style={{ fontSize: "1.4rem", marginBottom: ".6rem" }}>Tentang Paket Ini</h2>
                <p className="lead" style={{ fontSize: ".98rem" }}>{paket.deskripsi}</p>
              </div>

              {/* ITINERARY */}
              <div className="mt-8 reveal" style={{ marginTop: "2rem" }}>
                <p className="eyebrow on-cream">&#9670; Rincian Perjalanan</p>
                <h2 style={{ fontSize: "1.4rem", marginBottom: "1.2rem" }}>Itinerary Hari demi Hari</h2>
                <div className="timeline">
                  {paket.itinerary.map((it) => (
                    <div key={it.hari} className="tl-item">
                      <div className="tl-rail">
                        <div className="tl-dot">{it.hari}</div>
                        <div className="tl-line" />
                      </div>
                      <div className="tl-body">
                        <div className="tl-loc">{it.lokasi}</div>
                        <h4>Hari {it.hari}: {it.judul}</h4>
                        <p style={{ color: "var(--ink-soft)", fontSize: ".92rem", marginTop: ".3rem" }}>{it.deskripsi}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* INCLUDED / EXCLUDED */}
              <div className="grid2 mt-8 reveal" style={{ marginTop: "2rem" }}>
                <div className="card card-pad">
                  <h3 style={{ fontSize: "1.15rem", marginBottom: ".6rem", color: "var(--brand-deep)" }}>&#10003; Sudah Termasuk</h3>
                  <ul className="inc-list">
                    {paket.included.map((x) => (
                      <li key={x}><span className="ic">&#10003;</span> {x}</li>
                    ))}
                  </ul>
                </div>
                <div className="card card-pad">
                  <h3 style={{ fontSize: "1.15rem", marginBottom: ".6rem", color: "#B91C1C" }}>&#10007; Belum Termasuk</h3>
                  <ul className="exc-list">
                    {paket.excluded.map((x) => (
                      <li key={x}><span className="ic">&#10007;</span> {x}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* VISA DOCS */}
              <div className="card card-pad mt-8 reveal" style={{ marginTop: "2rem" }}>
                <p className="eyebrow on-cream">&#9670; Persyaratan &amp; Dokumen</p>
                <h3 style={{ fontSize: "1.2rem", marginTop: ".3rem", marginBottom: ".8rem" }}>Dokumen Visa &amp; Pendaftaran</h3>
                <div style={{ display: "grid", gap: ".5rem" }}>
                  {paket.visaDocs.map((d) => (
                    <div key={d} style={{ display: "flex", gap: ".6rem", alignItems: "flex-start", fontSize: ".92rem" }}>
                      <span style={{ color: "var(--gold)" }}>&#9670;</span>
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FASILITAS */}
              <div className="mt-8 reveal" style={{ marginTop: "2rem" }}>
                <h3 style={{ fontSize: "1.2rem", marginBottom: ".7rem" }}>Fasilitas Unggulan</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".5rem" }}>
                  {paket.fasilitas.map((f) => (
                    <span key={f} className="chip chip-yes">{f}</span>
                  ))}
                </div>
              </div>

              {/* PEMBIMPING */}
              {pembimbing && (
                <div className="card card-pad mt-8 reveal" style={{ marginTop: "2rem", display: "flex", gap: "1.2rem", alignItems: "center", flexWrap: "wrap" }}>
                  <Media media={pembimbing.foto.replace(/^\//, "")} ratio="1/1" tag={`Foto ${pembimbing.nama}.`} alt={pembimbing.nama} style={{ width: 80, height: 80 }} />
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <span className="eyebrow on-cream">&#9670; Pembimbing</span>
                    <h3 style={{ fontSize: "1.15rem", marginTop: ".2rem" }}>{pembimbing.nama}</h3>
                    <p className="lead" style={{ fontSize: ".86rem" }}>{pembimbing.gelar} &middot; {pembimbing.pengalaman}</p>
                  </div>
                  <Link href="/pembimbing" className="btn btn-outline btn-sm">Profil Lengkap</Link>
                </div>
              )}

              {/* TESTIMONI */}
              {testimoni.length > 0 && (
                <div className="mt-8 reveal" style={{ marginTop: "2rem" }}>
                  <p className="eyebrow on-cream">&#9670; Testimoni Paket Ini</p>
                  <h3 style={{ fontSize: "1.3rem", marginTop: ".3rem", marginBottom: "1rem" }}>Yang Sudah Berangkat Berkata</h3>
                  <div className="snap-row cols-2">
                    {testimoni.map((t, i) => (
                      <article key={i} className="review-card">
                        <span className="stars">{Array.from({ length: 5 }).map((_, s) => <span key={s}>{s < t.bintang ? "\u2605" : "\u2606"}</span>)}</span>
                        <p className="rc-quote" style={{ fontSize: ".9rem" }}>&ldquo;{t.quote}&rdquo;</p>
                        <div style={{ fontSize: ".82rem", color: "var(--ink-soft)" }}>&#8212; {t.nama}, {t.kota}</div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT: booking box */}
            <div>
              <PaketBookingBox paket={paket} />
            </div>
          </div>

          {/* RELATED */}
          <div className="mt-8 reveal" style={{ marginTop: "3rem" }}>
            <p className="eyebrow on-cream">&#9670; Bisa Juga</p>
            <h2 style={{ fontSize: "1.5rem", marginTop: ".3rem", marginBottom: "1.2rem" }}>Paket Terkait</h2>
            <div className="snap-row cols-3">
              {related.map((p) => (
                <PaketCard key={p.slug} paket={p} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
