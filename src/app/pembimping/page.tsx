import Link from "next/link";
import type { Metadata } from "next";
import { pembimbingList } from "@/data/pembimbing";
import { waLink } from "@/lib/wa";
import { Media } from "@/components/Media";

export const metadata: Metadata = { title: "Pembimbing & Muthawif", description: "Tim pembimbing umroh & haji Mabrur, bersertifikat Kemenag, berpengalaman mendampingi jamaah." };

export default function PembimbingPage() {
  return (
    <>
      <section className="pagehero">
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Beranda</Link>
            <span className="sep">&#9670;</span>
            <span>Pembimbing &amp; Muthawif</span>
          </nav>
          <p className="eyebrow mt-4">&#9670; Tim Kami</p>
          <h1>Pembimbing &amp; Muthawif</h1>
          <p>Setiap jamaah Mabrur didampingi ustaz pembimbing bersertifikat Kemenag, dari niat hingga kepulangan.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid3 reveal">
            {pembimbingList.map((pb) => (
              <article key={pb.id} className="pb-card">
                <div className="pb-media">
                  <Media media={pb.foto.replace(/^\//, "")} ratio="4/5" tag={`Foto ${pb.nama}, ${pb.gelar}. Potret profesional warm devotional. Rasio 4:5.`} alt={pb.nama} />
                </div>
                <div className="pb-body">
                  <span className="pb-role">{pb.gelar}</span>
                  <h2 className="pb-name" style={{ fontSize: "1.2rem" }}>{pb.nama}</h2>
                  <p className="lead" style={{ fontSize: ".86rem" }}>&#127891; {pb.sertifikasi}</p>
                  <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginTop: ".4rem" }}>
                    {pb.spesialisasi.map((s) => (
                      <span key={s} className="chip">{s}</span>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "1rem", marginTop: ".6rem", fontSize: ".82rem", color: "var(--ink-soft)" }}>
                    <span>&#9201; {pb.pengalaman}</span>
                    <span>&#128101; {pb.jamaahDibimbing}</span>
                  </div>
                  <blockquote style={{ borderLeft: "3px solid var(--gold)", paddingLeft: ".8rem", marginTop: ".8rem", fontStyle: "italic", color: "var(--ink-soft)", fontSize: ".9rem" }}>
                    &ldquo;{pb.quote}&rdquo;
                  </blockquote>
                </div>
              </article>
            ))}
          </div>

          <div className="card card-pad mt-8 reveal text-center" style={{ marginTop: "2.5rem", background: "var(--powder-soft)" }}>
            <h2 style={{ fontSize: "1.4rem" }}>Inilah yang akan mendampingi Anda</h2>
            <p className="lead center-narrow" style={{ marginInline: "auto" }}>
              Pembimbing kami tinggal di hotel yang sama dengan jamaah, siap membantu 24 jam, dan
              memastikan setiap ibadah sahih. Konsultasikan pilihan pembimbing untuk paket Anda.
            </p>
            <a className="btn btn-primary mt-4" href={waLink("pemilihan pembimbing paket Mabrur")} target="_blank" rel="noopener noreferrer">
              Konsultasi Pembimbing
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
