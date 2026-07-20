import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { artikelList, kategoriArtikel } from "@/data/artikel";
import { Media } from "@/components/Media";

export function generateStaticParams() {
  return kategoriArtikel.map((k) => ({ kategori: k }));
}

export function generateMetadata({ params }: { params: Promise<{ kategori: string }> }): Promise<Metadata> {
  return params.then(({ kategori }) => {
    if (!kategoriArtikel.includes(kategori)) return { title: "Kategori tidak ditemukan" };
    return { title: `Kategori: ${kategori}`, description: `Artikel Mabrur dalam kategori ${kategori}.` };
  });
}

export default async function KategoriPage({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  if (!kategoriArtikel.includes(kategori)) notFound();
  const items = artikelList.filter((a) => a.kategori === kategori);

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <Link href="/blog">Blog</Link>
            <span className="sep">&#9670;</span>
            <span>{kategori}</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Kategori</p>
          <h1>{kategori}</h1>
          <p>{items.length} artikel dalam kategori ini.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {items.length === 0 ? (
            <div className="card card-pad text-center">
              <h2>Belum ada artikel</h2>
              <p className="lead">Kategori ini belum memiliki artikel.</p>
              <Link href="/blog" className="btn btn-primary mt-4">Kembali ke Blog</Link>
            </div>
          ) : (
            <div className="grid3 reveal">
              {items.map((a) => (
                <Link key={a.slug} href={`/blog/${a.slug}`} className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <Media media={a.cover.replace(/^\//, "")} ratio="16/9" tag={`Cover ${a.judul}.`} alt={a.judul} />
                  <div style={{ padding: "1.1rem", display: "flex", flexDirection: "column", gap: ".4rem", flex: 1 }}>
                    <span className="chip" style={{ alignSelf: "flex-start" }}>{a.kategori}</span>
                    <h3 style={{ fontSize: "1.05rem" }}>{a.judul}</h3>
                    <p className="lead" style={{ fontSize: ".86rem" }}>{a.ringkasan}</p>
                    <span style={{ marginTop: "auto", fontSize: ".78rem", color: "var(--ink-soft)" }}>{a.menitBaca} menit baca</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
