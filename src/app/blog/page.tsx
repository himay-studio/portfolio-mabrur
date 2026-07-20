import Link from "next/link";
import type { Metadata } from "next";
import { artikelList, kategoriArtikel } from "@/data/artikel";
import { waLink } from "@/lib/wa";
import { Media } from "@/components/Media";

export const metadata: Metadata = { title: "Blog & Manasik", description: "Tips manasik, persiapan umroh, kesehatan, luggage, dan tata cara ibadah dari tim Mabrur." };

export default function BlogPage() {
  const featured = artikelList.find((a) => a.populer) || artikelList[0];
  const rest = artikelList.filter((a) => a.slug !== featured.slug);
  const sidebar = rest.slice(0, 4);

  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Blog</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Blog &amp; Manasik</p>
          <h1>Blog &amp; Manasik</h1>
          <p>Panduan persiapan umroh &amp; haji, tata cara ibadah, kesehatan, dan inspirasi dari pembimbing kami.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {/* FEATURED */}
          <Link href={`/blog/${featured.slug}`} className="card reveal" style={{ display: "grid", gridTemplateColumns: "1fr", overflow: "hidden", marginBottom: "2.5rem" }}>
            <Media media={featured.cover.replace(/^\//, "")} ratio="16/9" tag={`Cover artikel unggulan ${featured.judul}. Suasana ibadah / persiapan umroh. Rasio 16:9.`} alt={featured.judul} />
            <div style={{ padding: "1.6rem" }}>
              <span className="badge badge-gold">Unggulan</span>
              <span className="chip" style={{ marginLeft: ".4rem" }}>{featured.kategori}</span>
              <h2 style={{ fontSize: "clamp(1.4rem,3vw,2rem)", marginTop: ".6rem" }}>{featured.judul}</h2>
              <p className="lead" style={{ marginTop: ".4rem" }}>{featured.ringkasan}</p>
              <p style={{ fontSize: ".82rem", color: "var(--ink-soft)", marginTop: ".6rem" }}>{featured.penulis} &middot; {featured.menitBaca} menit baca</p>
            </div>
          </Link>

          {/* MAIN + SIDEBAR */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "2rem" }}>
            <div>
              <div className="grid2 reveal">
                {rest.map((a) => (
                  <Link key={a.slug} href={`/blog/${a.slug}`} className="card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                    <Media media={a.cover.replace(/^\//, "")} ratio="16/9" tag={`Cover ${a.judul}. Rasio 16:9.`} alt={a.judul} />
                    <div style={{ padding: "1.2rem", display: "flex", flexDirection: "column", gap: ".4rem", flex: 1 }}>
                      <span className="chip" style={{ alignSelf: "flex-start" }}>{a.kategori}</span>
                      <h3 style={{ fontSize: "1.1rem" }}>{a.judul}</h3>
                      <p className="lead" style={{ fontSize: ".88rem" }}>{a.ringkasan}</p>
                      <span style={{ marginTop: "auto", fontSize: ".78rem", color: "var(--ink-soft)" }}>{a.menitBaca} menit baca</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <aside>
              <div className="card card-pad reveal" style={{ position: "sticky", top: 96 }}>
                <h3 style={{ fontSize: "1.05rem", marginBottom: ".8rem" }}>Artikel Lainnya</h3>
                <div style={{ display: "grid", gap: ".8rem" }}>
                  {sidebar.map((a) => (
                    <Link key={a.slug} href={`/blog/${a.slug}`} style={{ display: "flex", gap: ".7rem", alignItems: "flex-start" }}>
                      <Media media={a.cover.replace(/^\//, "")} ratio="1/1" tag="" alt={a.judul} style={{ width: 56, height: 56, flex: "none" }} />
                      <div>
                        <strong style={{ display: "block", fontSize: ".88rem", fontFamily: "var(--font-head)" }}>{a.judul}</strong>
                        <span style={{ fontSize: ".76rem", color: "var(--ink-soft)" }}>{a.kategori} &middot; {a.menitBaca} mnt</span>
                      </div>
                    </Link>
                  ))}
                </div>
                <hr className="divider" style={{ margin: "1rem 0" }} />
                <h3 style={{ fontSize: "1.05rem", marginBottom: ".5rem" }}>Kategori</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
                  {kategoriArtikel.map((k) => (
                    <Link key={k} href={`/blog/kategori/${k}`} className="chip">{k}</Link>
                  ))}
                </div>
                <div className="card card-pad mt-6" style={{ marginTop: "1rem", background: "var(--powder-soft)", textAlign: "center" }}>
                  <strong style={{ fontFamily: "var(--font-head)" }}>Butuh bantuan persiapan?</strong>
                  <p className="lead" style={{ fontSize: ".84rem", marginTop: ".3rem" }}>Tim Mabrur siap membantu.</p>
                  <a className="btn btn-primary btn-sm btn-block mt-2" href={waLink("konsultasi dari blog Mabrur")} target="_blank" rel="noopener noreferrer">Konsultasi</a>
                </div>
              </div>
            </aside>
          </div>

          <style>{`@media (min-width:900px){ aside{ grid-column: 2; } }`}</style>
        </div>
      </section>
    </>
  );
}
