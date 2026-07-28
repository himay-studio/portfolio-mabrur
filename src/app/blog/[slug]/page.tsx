import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { artikelList, getArtikelBySlug, getRelatedArtikel, kategoriArtikel } from "@/data/artikel";
import { waLink } from "@/lib/wa";
import { Media } from "@/components/Media";

export function generateStaticParams() {
  return artikelList.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const a = getArtikelBySlug(slug);
    if (!a) return { title: "Artikel tidak ditemukan" };
    return { title: a.judul, description: a.ringkasan };
  });
}

export default async function ArtikelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArtikelBySlug(slug);
  if (!a) notFound();
  const related = getRelatedArtikel(slug, 4);

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <Link href="/blog">Blog</Link>
            <span className="sep">&#9670;</span>
            <span>{a.kategori}</span>
          </nav>
          <span className="chip mt-4" style={{ background: "rgba(201,162,39,.2)", color: "var(--gold-soft)", borderColor: "var(--gold)" }}>{a.kategori}</span>
          <h1 style={{ marginTop: ".6rem", fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>{a.judul}</h1>
          <p>{a.ringkasan}</p>
          <p style={{ fontSize: ".84rem", color: "rgba(255,255,255,.7)", marginTop: ".6rem" }}>{a.penulis} &middot; {a.menitBaca} menit baca</p>
        </div>
      </section>

      <article className="section">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <Media media={a.cover.replace(/^\//, "")} ratio="16/9" tag={`Cover ${a.judul}. Suasana ibadah / persiapan umroh, golden hour. Rasio 16:9.`} alt={a.judul} className="reveal" />
          <div className="reveal" style={{ marginTop: "1.8rem", display: "grid", gap: "1.2rem" }}>
            {a.isi.map((p, i) => (
              <p key={i} style={{ fontSize: "1.05rem", lineHeight: 1.8, color: "var(--ink)" }}>{p}</p>
            ))}
          </div>

          <div className="reveal" style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
            {kategoriArtikel.map((k) => (
              <Link key={k} href={`/blog/kategori/${k}`} className="chip">{k}</Link>
            ))}
          </div>
        </div>
      </article>

      {/* RELATED + CTA */}
      <section className="section" style={{ background: "var(--powder-soft)", paddingTop: "3rem" }}>
        <div className="wrap">
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1.2rem" }}>Artikel Lainnya</h2>
          <div className="snap-row cols-2 reveal">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <Media media={r.cover.replace(/^\//, "")} ratio="16/9" tag="" alt={r.judul} />
                <div style={{ padding: "1.1rem" }}>
                  <span className="chip" style={{ marginBottom: ".4rem" }}>{r.kategori}</span>
                  <strong style={{ display: "block", fontFamily: "var(--font-head)", fontSize: "1.05rem" }}>{r.judul}</strong>
                  <span style={{ fontSize: ".8rem", color: "var(--ink-soft)" }}>{r.menitBaca} menit baca</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="cta-band mt-8 reveal" style={{ marginTop: "2.5rem" }}>
            <div className="wrap text-center">
              <h2>Siap Memulai Persiapan?</h2>
              <p className="center-narrow" style={{ marginInline: "auto" }}>Konsultasikan rencana umroh atau haji Anda dengan tim Mabrur.</p>
              <a className="btn btn-primary btn-lg mt-4" href={waLink(`konsultasi dari artikel ${a.judul}`)} target="_blank" rel="noopener noreferrer">
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
